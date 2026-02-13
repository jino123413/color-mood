import { useState } from 'react';
import { ColorEntry } from '../types';
import { getContrastColor } from '../utils/color-utils';
import { getDaysInMonth, getFirstDayOfMonth, formatMonthYear, getTodayString } from '../utils/date-utils';

interface PaletteScreenProps {
  entries: ColorEntry[];
  getEntriesForMonth: (year: number, month: number) => ColorEntry[];
  streak: number;
  onBack: () => void;
}

export const PaletteScreen = ({
  entries,
  getEntriesForMonth,
  streak,
  onBack,
}: PaletteScreenProps) => {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth() + 1);

  const monthEntries = getEntriesForMonth(viewYear, viewMonth);
  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const todayStr = getTodayString();
  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

  const handlePrev = () => {
    if (viewMonth === 1) {
      setViewYear(viewYear - 1);
      setViewMonth(12);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const handleNext = () => {
    if (viewMonth === 12) {
      setViewYear(viewYear + 1);
      setViewMonth(1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  // Build calendar cells
  const cells: { day: number; entry: ColorEntry | null; isCurrentMonth: boolean; isToday: boolean }[] = [];

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    cells.push({ day: 0, entry: null, isCurrentMonth: false, isToday: false });
  }

  // Days of the month
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${viewYear}-${String(viewMonth).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const entry = monthEntries.find((e) => e.date === dateStr) ?? null;
    cells.push({ day: d, entry, isCurrentMonth: true, isToday: dateStr === todayStr });
  }

  // Find dominant zone for this month
  const dominantZone = monthEntries.length > 0
    ? (() => {
        const counts: Record<string, number> = {};
        for (const e of monthEntries) {
          const zone = e.colorName.split(' ').pop() || '';
          counts[zone] = (counts[zone] || 0) + 1;
        }
        return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
      })()
    : '';

  return (
    <div className="screen-enter" style={{ padding: '24px 20px', paddingBottom: '40px' }}>
      <button className="back-button" onClick={onBack}>
        <i className="ri-arrow-left-s-line"></i>
        돌아가기
      </button>

      <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px' }}>월간 팔레트</h2>

      {/* Month navigation */}
      <div className="palette-header" style={{ marginBottom: '16px' }}>
        <span className="palette-month">{formatMonthYear(viewYear, viewMonth)}</span>
        <div className="palette-nav">
          <button onClick={handlePrev}>
            <i className="ri-arrow-left-s-line"></i>
          </button>
          <button onClick={handleNext}>
            <i className="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>

      {/* Calendar grid */}
      <div className="calendar-grid" style={{ marginBottom: '20px' }}>
        {weekdays.map((wd) => (
          <div key={wd} className="calendar-weekday">{wd}</div>
        ))}
        {cells.map((cell, i) => {
          if (!cell.isCurrentMonth) {
            return <div key={i} className="calendar-cell other-month" />;
          }
          if (cell.entry) {
            return (
              <div
                key={i}
                className={`calendar-cell filled ${cell.isToday ? 'today' : ''}`}
                style={{
                  backgroundColor: cell.entry.hex,
                  color: getContrastColor(cell.entry.hex),
                  animationDelay: `${i * 0.02}s`,
                }}
              >
                {cell.day}
              </div>
            );
          }
          return (
            <div
              key={i}
              className={`calendar-cell empty ${cell.isToday ? 'today' : ''}`}
            >
              {cell.day}
            </div>
          );
        })}
      </div>

      {/* Color bar */}
      {monthEntries.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            이번 달 컬러 바
          </p>
          <div className="color-bar">
            {monthEntries
              .sort((a, b) => a.date.localeCompare(b.date))
              .map((e, i) => (
                <div
                  key={i}
                  className="color-bar-segment"
                  style={{ backgroundColor: e.hex }}
                />
              ))}
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="palette-summary">
        <div className="summary-item">
          <span className="summary-value">{monthEntries.length}</span>
          <span className="summary-label">기록일</span>
        </div>
        {dominantZone && (
          <div className="summary-item">
            <span className="summary-value">{dominantZone}</span>
            <span className="summary-label">가장 많은 색</span>
          </div>
        )}
        <div className="summary-item">
          <span className="summary-value">{streak}</span>
          <span className="summary-label">연속일</span>
        </div>
      </div>
    </div>
  );
};
