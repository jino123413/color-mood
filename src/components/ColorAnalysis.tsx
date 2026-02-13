import { useMemo } from 'react';
import { ColorEntry, ColorStats } from '../types';
import { getInsightMessage } from '../utils/color-utils';
import { HUE_ZONES } from '../data/color-names';
import { hslToHex } from '../utils/color-utils';

interface ColorAnalysisProps {
  stats: ColorStats;
  entries: ColorEntry[];
  getEntriesForMonth: (year: number, month: number) => ColorEntry[];
  onBack: () => void;
}

export const ColorAnalysis = ({
  stats,
  entries,
  getEntriesForMonth,
  onBack,
}: ColorAnalysisProps) => {
  const insightMessage = getInsightMessage(stats.dominantZone);

  // Build donut chart segments
  const donutSegments = useMemo(() => {
    const total = stats.totalEntries || 1;
    const segments: { zone: string; percentage: number; color: string }[] = [];
    let accumulated = 0;

    for (const { zone, range } of HUE_ZONES) {
      const count = stats.hueDistribution[zone] || 0;
      if (count === 0) continue;
      const percentage = (count / total) * 100;
      const midHue = (range[0] + range[1]) / 2;
      segments.push({
        zone,
        percentage,
        color: hslToHex(midHue, 70, 55),
      });
      accumulated += percentage;
    }
    return segments;
  }, [stats]);

  // Build SVG donut
  const donutSvg = useMemo(() => {
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    return donutSegments.map((seg, i) => {
      const dashLength = (seg.percentage / 100) * circumference;
      const dashOffset = -offset;
      offset += dashLength;

      return (
        <circle
          key={i}
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke={seg.color}
          strokeWidth="28"
          strokeDasharray={`${dashLength} ${circumference - dashLength}`}
          strokeDashoffset={dashOffset}
          style={{ transition: 'all 0.5s ease' }}
        />
      );
    });
  }, [donutSegments]);

  // Month compare
  const now = new Date();
  const thisMonth = getEntriesForMonth(now.getFullYear(), now.getMonth() + 1);
  const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonth = getEntriesForMonth(lastMonthDate.getFullYear(), lastMonthDate.getMonth() + 1);

  return (
    <div className="screen-enter" style={{ padding: '24px 20px', paddingBottom: '40px' }}>
      <button className="back-button" onClick={onBack}>
        <i className="ri-arrow-left-s-line"></i>
        돌아가기
      </button>

      <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px' }}>나의 색 분석</h2>

      {stats.totalEntries === 0 ? (
        <div className="already-recorded">
          아직 기록이 없어요. 색을 기록하고 분석을 확인해보세요!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px' }}>
          {/* Donut chart */}
          <div className="donut-chart">
            <svg viewBox="0 0 200 200" width="200" height="200">
              {donutSvg}
            </svg>
            <div className="donut-center">
              <span style={{ fontSize: '28px', fontWeight: 700, color: 'var(--primary-dark)' }}>
                {stats.totalEntries}
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>기록</span>
            </div>
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
            {donutSegments.map((seg) => (
              <div key={seg.zone} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: seg.color }} />
                <span style={{ color: 'var(--text-secondary)' }}>{seg.zone} {Math.round(seg.percentage)}%</span>
              </div>
            ))}
          </div>

          {/* Top 3 colors */}
          {stats.topColors.length > 0 && (
            <div style={{ width: '100%' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '12px' }}>자주 선택한 색</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {stats.topColors.slice(0, 3).map((color, i) => (
                  <div key={i} className="top-color-item">
                    <div
                      className="top-color-circle"
                      style={{
                        width: i === 0 ? 48 : i === 1 ? 40 : 32,
                        height: i === 0 ? 48 : i === 1 ? 40 : 32,
                        backgroundColor: color.hex,
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '14px' }}>{color.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', fontFamily: 'monospace' }}>
                        {color.hex} · {color.count}회
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Insight */}
          <div className="insight-card" style={{ width: '100%' }}>
            <i className="ri-sparkling-2-line" style={{ fontSize: '24px', color: 'var(--primary)', marginBottom: '8px', display: 'block' }}></i>
            <p className="insight-text">{insightMessage}</p>
          </div>

          {/* Month compare */}
          {lastMonth.length > 0 && thisMonth.length > 0 && (
            <div className="month-compare" style={{ width: '100%' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>월간 비교</h3>
              <div>
                <span className="month-compare-label">지난달</span>
                <div className="color-bar" style={{ marginTop: '4px' }}>
                  {lastMonth
                    .sort((a, b) => a.date.localeCompare(b.date))
                    .map((e, i) => (
                      <div key={i} className="color-bar-segment" style={{ backgroundColor: e.hex }} />
                    ))}
                </div>
              </div>
              <div>
                <span className="month-compare-label">이번달</span>
                <div className="color-bar" style={{ marginTop: '4px' }}>
                  {thisMonth
                    .sort((a, b) => a.date.localeCompare(b.date))
                    .map((e, i) => (
                      <div key={i} className="color-bar-segment" style={{ backgroundColor: e.hex }} />
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
