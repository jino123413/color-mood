import { useMemo } from 'react';
import { ColorEntry, ColorStats } from '../types';
import { HUE_ZONES } from '../data/color-names';
import { hslToHex } from '../utils/color-utils';
import { SparkleIcon } from './BrandIcons';

interface ColorAnalysisProps {
  stats: ColorStats;
  entries: ColorEntry[];
  getEntriesForMonth: (year: number, month: number) => ColorEntry[];
  onBack: () => void;
}

function getAnalysisLine(totalEntries: number, dominantZone: string) {
  if (totalEntries < 3) return '기록이 3일 이상 쌓이면 패턴이 더 정확해집니다.';
  if (!dominantZone) return '색상 선택 패턴이 안정적으로 형성되고 있어요.';
  return `이번 달에는 "${dominantZone}" 톤 비중이 높아요.`;
}

export const ColorAnalysis = ({ stats, getEntriesForMonth, onBack }: ColorAnalysisProps) => {
  const insightMessage = getAnalysisLine(stats.totalEntries, stats.dominantZone);

  const donutSegments = useMemo(() => {
    const total = stats.totalEntries || 1;
    const segments: { zone: string; percentage: number; color: string }[] = [];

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
    }
    return segments;
  }, [stats]);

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

  const now = new Date();
  const thisMonth = getEntriesForMonth(now.getFullYear(), now.getMonth() + 1);
  const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonth = getEntriesForMonth(lastMonthDate.getFullYear(), lastMonthDate.getMonth() + 1);

  return (
    <div className="screen-enter" style={{ padding: '24px 20px', paddingBottom: '40px' }}>
      <button className="back-button" onClick={onBack}>
        돌아가기
      </button>

      <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px' }}>색 분석 리포트</h2>

      {stats.totalEntries === 0 ? (
        <div className="already-recorded">아직 기록이 없어요. 오늘의 색을 먼저 저장해 주세요.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
          <div className="donut-chart">
            <svg viewBox="0 0 200 200" width="200" height="200">
              {donutSvg}
            </svg>
            <div className="donut-center">
              <span style={{ fontSize: '28px', fontWeight: 700, color: 'var(--primary-dark)' }}>{stats.totalEntries}</span>
              <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>총 기록</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
            {donutSegments.map((seg) => (
              <div key={seg.zone} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: seg.color }} />
                <span style={{ color: 'var(--text-secondary)' }}>
                  {seg.zone} {Math.round(seg.percentage)}%
                </span>
              </div>
            ))}
          </div>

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

          <div className="insight-card" style={{ width: '100%' }}>
            <span style={{ marginBottom: '8px', display: 'inline-flex' }}>
              <SparkleIcon size={24} color="var(--primary)" />
            </span>
            <p className="insight-text">{insightMessage}</p>
          </div>

          {lastMonth.length > 0 && thisMonth.length > 0 && (
            <div className="month-compare" style={{ width: '100%' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>전월 대비</h3>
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
