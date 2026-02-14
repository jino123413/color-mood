import { useMemo, useState } from 'react';
import { ColorEntry } from '../types';
import { getContrastColor } from '../utils/color-utils';
import { getDaysInMonth, getFirstDayOfMonth, getTodayString } from '../utils/date-utils';

interface PaletteScreenProps {
  entries: ColorEntry[];
  getEntriesForMonth: (year: number, month: number) => ColorEntry[];
  streak: number;
  onBack: () => void;
}

export const PaletteScreen = ({ getEntriesForMonth, streak, onBack }: PaletteScreenProps) => {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth() + 1);

  const monthEntries = getEntriesForMonth(viewYear, viewMonth);
  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const todayStr = getTodayString();
  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

  const monthLabel = `${viewYear}년 ${viewMonth}월`;
  const completionRate = Math.round((monthEntries.length / daysInMonth) * 100);

  const dominantZone = useMemo(() => {
    if (monthEntries.length === 0) return '-';
    const counts: Record<string, number> = {};
    for (const item of monthEntries) {
      const zone = item.colorName.split(' ').pop() || item.colorName;
      counts[zone] = (counts[zone] || 0) + 1;
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '-';
  }, [monthEntries]);

  const cells: { day: number; entry: ColorEntry | null; isCurrentMonth: boolean; isToday: boolean }[] = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push({ day: 0, entry: null, isCurrentMonth: false, isToday: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${viewYear}-${String(viewMonth).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const entry = monthEntries.find((e) => e.date === dateStr) ?? null;
    cells.push({ day: d, entry, isCurrentMonth: true, isToday: dateStr === todayStr });
  }

  const handlePrev = () => {
    if (viewMonth === 1) {
      setViewYear((prev) => prev - 1);
      setViewMonth(12);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (viewMonth === 12) {
      setViewYear((prev) => prev + 1);
      setViewMonth(1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  return (
    <div className="screen-enter" style={{ padding: '24px 20px', paddingBottom: '40px' }}>
      <button className="back-button" onClick={onBack}>
        돌아가기
      </button>

      <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>월간 팔레트</h2>

      <div style={{ marginBottom: '16px' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginBottom: '6px' }}>
          기록 진행도 {monthEntries.length}/{daysInMonth}일 ({completionRate}%)
        </p>
        <div style={{ height: '8px', borderRadius: '999px', background: 'var(--surface)', overflow: 'hidden' }}>
          <div style={{ width: `${completionRate}%`, height: '100%', background: 'var(--primary)' }} />
        </div>
      </div>

      <div className="palette-header" style={{ marginBottom: '16px' }}>
        <span className="palette-month">{monthLabel}</span>
        <div className="palette-nav">
          <button onClick={handlePrev}>
            <i className="ri-arrow-left-s-line" />
          </button>
          <button onClick={handleNext}>
            <i className="ri-arrow-right-s-line" />
          </button>
        </div>
      </div>

      <div className="calendar-grid" style={{ marginBottom: '20px' }}>
        {weekdays.map((wd) => (
          <div key={wd} className="calendar-weekday">
            {wd}
          </div>
        ))}
        {cells.map((cell, i) => {
          if (!cell.isCurrentMonth) return <div key={i} className="calendar-cell other-month" />;
          if (cell.entry) {
            return (
              <div
                key={i}
                className={`calendar-cell filled ${cell.isToday ? 'today' : ''}`}
                style={{
                  backgroundColor: cell.entry.hex,
                  color: getContrastColor(cell.entry.hex),
                  animationDelay: `${i * 0.01}s`,
                }}
              >
                {cell.day}
              </div>
            );
          }
          return (
            <div key={i} className={`calendar-cell empty ${cell.isToday ? 'today' : ''}`}>
              {cell.day}
            </div>
          );
        })}
      </div>

      {monthEntries.length > 0 ? (
        <div style={{ marginBottom: '20px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>월간 색상 흐름</p>
          <div className="color-bar">
            {monthEntries
              .sort((a, b) => a.date.localeCompare(b.date))
              .map((entry, i) => (
                <div key={i} className="color-bar-segment" style={{ backgroundColor: entry.hex }} />
              ))}
          </div>
        </div>
      ) : (
        <div className="already-recorded" style={{ marginBottom: '20px' }}>
          아직 기록이 없어요. 오늘의 색을 먼저 기록해 주세요.
        </div>
      )}

      <div className="palette-summary">
        <div className="summary-item">
          <span className="summary-value">{monthEntries.length}</span>
          <span className="summary-label">기록일</span>
        </div>
        <div className="summary-item">
          <span className="summary-value">{dominantZone}</span>
          <span className="summary-label">대표 톤</span>
        </div>
        <div className="summary-item">
          <span className="summary-value">{streak}</span>
          <span className="summary-label">연속 기록</span>
        </div>
      </div>
    </div>
  );
};
