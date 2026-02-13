import { ColorEntry } from '../types';
import { getContrastColor } from '../utils/color-utils';

interface ResultScreenProps {
  entry: ColorEntry;
  monthEntries: ColorEntry[];
  onViewPalette: () => void;
  onViewAnalysis: () => void;
  onShare: () => void;
}

export const ResultScreen = ({
  entry,
  monthEntries,
  onViewPalette,
  onViewAnalysis,
  onShare,
}: ResultScreenProps) => {
  const contrastColor = getContrastColor(entry.hex);
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();

  // Build mini palette for current month
  const miniPalette: (string | null)[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const found = monthEntries.find((e) => e.date === dateStr);
    miniPalette.push(found ? found.hex : null);
  }

  return (
    <div className="screen-enter" style={{ padding: '24px 20px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px' }}>
        {/* Hero color card */}
        <div
          className="result-card"
          style={{ backgroundColor: entry.hex, margin: '0 auto' }}
        >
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

        {/* Mini monthly palette */}
        <div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '10px' }}>
            이번 달 팔레트
          </p>
          <div className="mini-palette">
            {miniPalette.map((color, i) => (
              <div
                key={i}
                className={`mini-palette-dot ${color ? '' : 'empty'}`}
                style={color ? { backgroundColor: color } : undefined}
              />
            ))}
          </div>
        </div>

        {/* Share button */}
        <button className="share-btn" onClick={onShare}>
          <i className="ri-share-line"></i>
          오늘의 색 공유하기
        </button>

        {/* AD action buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
          <button className="action-btn" onClick={onViewPalette}>
            <span className="ad-badge">AD</span>
            <i className="ri-palette-line"></i>
            월간 팔레트 보기
          </button>
          <p className="ad-notice">광고 시청 후 월간 팔레트를 볼 수 있어요</p>

          <button className="action-btn" onClick={onViewAnalysis}>
            <span className="ad-badge">AD</span>
            <i className="ri-pie-chart-line"></i>
            색 분석 리포트
          </button>
          <p className="ad-notice">광고 시청 후 색 분석 리포트를 볼 수 있어요</p>
        </div>
      </div>
    </div>
  );
};
