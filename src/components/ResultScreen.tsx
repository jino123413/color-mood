import { ColorEntry } from '../types';
import { getContrastColor, describeColorMeaning, hslToHex } from '../utils/color-utils';
import { getColorName } from '../data/color-names';
import { getYesterdayString } from '../utils/date-utils';
import { PaletteIcon, PieChartIcon } from './BrandIcons';
import BannerAd from './BannerAd';

interface ResultScreenProps {
  entry: ColorEntry;
  monthEntries: ColorEntry[];
  allEntries: ColorEntry[];
  onViewPalette: () => void;
  onViewAnalysis: () => void;
  onRepick: () => void;
}

function getDateOffset(daysAgo: number) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function hueDistance(a: number, b: number) {
  const diff = Math.abs(a - b);
  return Math.min(diff, 360 - diff);
}

export const ResultScreen = ({ entry, monthEntries, allEntries, onViewPalette, onViewAnalysis, onRepick }: ResultScreenProps) => {
  const contrastColor = getContrastColor(entry.hex);
  const meaning = describeColorMeaning(entry.hue, entry.saturation, entry.lightness);

  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const recordedDays = monthEntries.length;
  const completionRate = Math.round((recordedDays / daysInMonth) * 100);

  const zoneCounts: Record<string, number> = {};
  for (const item of monthEntries) {
    const zone = item.colorName.split(' ').pop() || item.colorName;
    zoneCounts[zone] = (zoneCounts[zone] || 0) + 1;
  }
  const dominantZone = Object.entries(zoneCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '-';

  const avgLightness =
    monthEntries.length > 0
      ? Math.round(monthEntries.reduce((sum, item) => sum + item.lightness, 0) / monthEntries.length)
      : 0;

  const miniPalette: (string | null)[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const found = monthEntries.find((e) => e.date === dateStr);
    miniPalette.push(found ? found.hex : null);
  }

  const yesterdayEntry = allEntries.find((item) => item.date === getYesterdayString()) ?? null;
  const hueDiff = yesterdayEntry ? hueDistance(entry.hue, yesterdayEntry.hue) : null;
  const satDiff = yesterdayEntry ? entry.saturation - yesterdayEntry.saturation : null;
  const lightDiff = yesterdayEntry ? entry.lightness - yesterdayEntry.lightness : null;

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const date = getDateOffset(6 - i);
    return allEntries.find((item) => item.date === date) ?? null;
  });

  const tomorrowHue = (entry.hue + 26) % 360;
  const tomorrowSaturation = Math.max(40, Math.min(78, Math.round(entry.saturation + (meaning.energy === '높음' ? -10 : 8))));
  const tomorrowLightness = Math.max(38, Math.min(72, Math.round(entry.lightness + (meaning.tone === '깊이감' ? 8 : -3))));
  const tomorrowHex = hslToHex(tomorrowHue, tomorrowSaturation, tomorrowLightness);
  const tomorrowName = getColorName(tomorrowHue, tomorrowSaturation, tomorrowLightness);

  return (
    <div className="screen-enter" style={{ padding: '24px 20px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
        <div className="result-card" style={{ backgroundColor: entry.hex, margin: '0 auto' }}>
          <span className="result-card-name" style={{ color: contrastColor }}>
            {entry.colorName}
          </span>
          <span className="result-card-date" style={{ color: contrastColor }}>
            {entry.date}
          </span>
          <span className="result-card-hex" style={{ color: contrastColor }}>
            {entry.hex}
          </span>
        </div>

        <div className="result-insight">
          <p className="result-insight-title">오늘의 색 해석</p>
          <div className="meaning-chip-list" style={{ marginBottom: '8px' }}>
            <span className="meaning-chip">온도 {meaning.temperature}</span>
            <span className="meaning-chip">에너지 {meaning.energy}</span>
            <span className="meaning-chip">톤 {meaning.tone}</span>
          </div>
          <p className="result-insight-body">{meaning.summary}</p>
          <p className="result-insight-action">추천 액션: {meaning.action}</p>
        </div>

        <div className="result-compare-box">
          <p className="result-compare-title">어제 대비</p>
          {yesterdayEntry ? (
            <p className="result-compare-body">
              색상 거리 {hueDiff}°, 채도 {satDiff! >= 0 ? '+' : ''}{satDiff}, 밝기 {lightDiff! >= 0 ? '+' : ''}{lightDiff}
            </p>
          ) : (
            <p className="result-compare-body">어제 기록이 없어 비교 데이터가 없습니다.</p>
          )}
        </div>

        <div style={{ width: '100%' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '10px' }}>
            이번 달 팔레트 진행도 {recordedDays}/{daysInMonth}일 ({completionRate}%)
          </p>
          <div className="mini-palette">
            {miniPalette.map((color, i) => (
              <div key={i} className={`mini-palette-dot ${color ? '' : 'empty'}`} style={color ? { backgroundColor: color } : undefined} />
            ))}
          </div>
        </div>

        <div className="result-kpi-grid">
          <div className="result-kpi-item">
            <span className="result-kpi-value">{recordedDays}일</span>
            <span className="result-kpi-label">월간 기록일</span>
          </div>
          <div className="result-kpi-item">
            <span className="result-kpi-value">{dominantZone}</span>
            <span className="result-kpi-label">대표 톤</span>
          </div>
          <div className="result-kpi-item">
            <span className="result-kpi-value">{avgLightness}%</span>
            <span className="result-kpi-label">평균 밝기</span>
          </div>
        </div>

        <div className="trend-card">
          <p className="trend-title">최근 7일 흐름</p>
          <div className="trend-row">
            <span className="trend-label">에너지</span>
            <div className="trend-bars">
              {last7.map((item, idx) => (
                <div
                  key={`s-${idx}`}
                  className={`trend-bar ${item ? 'filled' : 'empty'}`}
                  style={item ? { height: `${Math.max(14, Math.round(item.saturation * 0.46))}px` } : undefined}
                />
              ))}
            </div>
          </div>
          <div className="trend-row">
            <span className="trend-label">밝기</span>
            <div className="trend-bars">
              {last7.map((item, idx) => (
                <div
                  key={`l-${idx}`}
                  className={`trend-bar tone ${item ? 'filled' : 'empty'}`}
                  style={item ? { height: `${Math.max(14, Math.round(item.lightness * 0.46))}px` } : undefined}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="tomorrow-card">
          <p className="tomorrow-title">내일 제안 톤</p>
          <div className="tomorrow-content">
            <div className="tomorrow-swatch" style={{ backgroundColor: tomorrowHex }} />
            <div>
              <p className="tomorrow-name">{tomorrowName}</p>
              <p className="tomorrow-desc">오늘과 다른 리듬을 위한 추천 색이에요.</p>
            </div>
          </div>
        </div>

        <button className="repick-btn" onClick={onRepick}>
          다시 뽑기
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
          <button className="action-btn" onClick={onViewPalette}>
            <span className="ad-badge">AD</span>
            <PaletteIcon size={16} color="currentColor" />
            월간 팔레트 보기
          </button>
          <p className="ad-notice">광고 시청 후 월간 팔레트를 자세히 볼 수 있어요.</p>

          <button className="action-btn" onClick={onViewAnalysis}>
            <span className="ad-badge">AD</span>
            <PieChartIcon size={16} color="currentColor" />
            색 분석 리포트 보기
          </button>
          <p className="ad-notice">광고 시청 후 월간 색 분석 리포트를 열 수 있어요.</p>
        </div>

        <BannerAd adGroupId="ait.v2.live.2330680d4be34743" />
      </div>
    </div>
  );
};
