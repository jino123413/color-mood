import { ColorWheel } from './ColorWheel';
import { FireIcon, CheckCircleIcon } from './BrandIcons';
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
  const currentName = getColorName(selectedHue, selectedSaturation, selectedLightness);
  const hasTodayEntry = Boolean(todayEntry) && !yesterdayMode;

  const handleConfirm = () => {
    onConfirm(selectedHue, selectedSaturation, selectedLightness);
  };

  return (
    <div className="screen-enter" style={{ padding: '24px 20px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
        {streak.currentStreak > 0 && (
          <div className="streak-chip">
            <FireIcon size={14} color="currentColor" />
            {streak.currentStreak}일 연속
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center', marginBottom: '22px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, lineHeight: 1.5, color: 'var(--text-primary)' }}>
          {yesterdayMode ? '어제의 감정 색' : '오늘의 감정 색'}
          <br />
          직접 고르고 기록하세요
        </h2>
      </div>

      {hasTodayEntry ? (
        <div className="already-recorded" style={{ marginBottom: '14px' }}>
          <span style={{ display: 'inline-flex', marginRight: '6px', verticalAlign: 'middle' }}>
            <CheckCircleIcon size={14} color="currentColor" />
          </span>
          오늘 색이 이미 저장되어 있어요. 다시 기록하면 오늘 결과가 갱신됩니다.
        </div>
      ) : null}

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <ColorWheel
          onColorSelect={onColorSelect}
          selectedHue={selectedHue}
          selectedSaturation={selectedSaturation}
          selectedLightness={selectedLightness}
        />

        <div className="color-preview" style={{ width: '100%', maxWidth: '320px' }}>
          <div className="color-preview-circle" style={{ backgroundColor: currentHex }} />
          <div>
            <div className="color-preview-name">{currentName}</div>
            <div className="color-preview-hex">{currentHex}</div>
          </div>
        </div>

        <button className="cta-button" style={{ backgroundColor: currentHex, maxWidth: '320px' }} onClick={handleConfirm}>
          {hasTodayEntry ? '오늘 색 다시 기록하기' : '오늘 색 기록하기'}
        </button>
      </div>
    </div>
  );
};
