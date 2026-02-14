import {
  ArrowRightIcon,
  CloseCircleIcon,
  CloseIcon,
  FireIcon,
  PaletteIcon,
  ShieldCheckIcon,
} from './BrandIcons';

interface StreakShieldProps {
  streak: number;
  onWatch: () => void;
  onDismiss: () => void;
}

export const StreakShield = ({ streak, onWatch, onDismiss }: StreakShieldProps) => {
  return (
    <div className="streak-shield-overlay">
      <div className="streak-shield-modal">
        <button className="shield-close" onClick={onDismiss}>
          <CloseIcon size={18} color="currentColor" />
        </button>

        <div className="shield-icon">
          <PaletteIcon size={28} color="var(--primary)" />
        </div>

        <h3 className="shield-title">
          <span className="streak-count">{streak}일</span> 연속 기록이<br/>
          끊어질 위기예요!
        </h3>

        <p className="shield-description">
          어제 색을 기록하지 않았어요.<br/>
          지금 광고를 보면 어제 색을 기록할 수 있어요.
        </p>

        <div className="shield-streak-preview">
          <div className="streak-fire">
            <FireIcon size={14} color="currentColor" />
            <span>{streak}일</span>
          </div>
          <ArrowRightIcon size={20} color="var(--text-tertiary)" />
          <div className="streak-danger">
            <CloseCircleIcon size={14} color="currentColor" />
            <span>0일</span>
          </div>
        </div>

        <button className="shield-btn" onClick={onWatch}>
          <span className="ad-badge">AD</span>
          <ShieldCheckIcon size={16} color="currentColor" />
          연속 기록 지키기
        </button>
        <p className="ad-notice">광고 시청 후 어제 날짜로 색을 기록할 수 있어요</p>
      </div>
    </div>
  );
};
