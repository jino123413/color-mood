import { ColorWheel } from './ColorWheel';
import { ColorEntry, StreakData } from '../types';
import { hslToHex } from '../utils/color-utils';
import { getColorName } from '../data/color-names';

interface HomeScreenProps {
  streak: StreakData;
  todayEntry: ColorEntry | null;
  onConfirm: (hue: number, saturation: number, lightness: number) => void;
  selectedHue: number;
  selectedSaturation: number;
  selectedLightness: number;
  onColorSelect: (hue: number, saturation: number, lightness: number) => void;
  yesterdayMode: boolean;
}

export const HomeScreen = ({
  streak,
  todayEntry,
  onConfirm,
  selectedHue,
  selectedSaturation,
  selectedLightness,
  onColorSelect,
  yesterdayMode,
}: HomeScreenProps) => {
  const currentHex = hslToHex(selectedHue, selectedSaturation, selectedLightness);

  const handleConfirm = () => {
    onConfirm(selectedHue, selectedSaturation, selectedLightness);
  };

  return (
    <div className="screen-enter" style={{ padding: '24px 20px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
        {streak.currentStreak > 0 && (
          <div className="streak-chip">
            <i className="ri-fire-fill"></i>
            {streak.currentStreak}일째
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, lineHeight: 1.5, color: 'var(--text-primary)' }}>
          {yesterdayMode ? '어제의 감정을' : '오늘의 감정을'}
          <br />
          색으로 담아보세요
        </h2>
      </div>

      {todayEntry && !yesterdayMode ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div
            className="result-card"
            style={{ backgroundColor: todayEntry.hex, margin: '0 auto' }}
          >
            <span className="result-card-name" style={{ color: 'white' }}>
              {todayEntry.colorName}
            </span>
            <span className="result-card-date" style={{ color: 'rgba(255,255,255,0.8)' }}>
              {todayEntry.date}
            </span>
          </div>
          <div className="already-recorded">
            <i className="ri-check-line" style={{ marginRight: '6px' }}></i>
            이미 오늘의 색을 기록했어요
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
          <ColorWheel
            onColorSelect={onColorSelect}
            selectedHue={selectedHue}
            selectedSaturation={selectedSaturation}
            selectedLightness={selectedLightness}
          />

          <button
            className="cta-button"
            style={{ backgroundColor: currentHex, maxWidth: '320px' }}
            onClick={handleConfirm}
          >
            이 색으로 기록하기
          </button>
        </div>
      )}
    </div>
  );
};
