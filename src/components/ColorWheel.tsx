import { useRef, useState, useCallback } from 'react';
import { hslToHex, getContrastColor } from '../utils/color-utils';
import { getColorName } from '../data/color-names';

interface ColorWheelProps {
  onColorSelect: (hue: number, saturation: number, lightness: number) => void;
  selectedHue: number;
  selectedSaturation: number;
  selectedLightness: number;
}

export const ColorWheel = ({
  onColorSelect,
  selectedHue,
  selectedSaturation,
  selectedLightness,
}: ColorWheelProps) => {
  const wheelRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleInteraction = useCallback(
    (clientX: number, clientY: number) => {
      const wheel = wheelRef.current;
      if (!wheel) return;

      const rect = wheel.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const maxRadius = rect.width / 2;

      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > maxRadius) return;

      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      const hue = ((angle + 90 + 360) % 360);
      const saturation = Math.min(100, (distance / maxRadius) * 100);

      onColorSelect(Math.round(hue), Math.round(saturation), selectedLightness);
    },
    [onColorSelect, selectedLightness],
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      setIsDragging(true);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      handleInteraction(e.clientX, e.clientY);
    },
    [handleInteraction],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      handleInteraction(e.clientX, e.clientY);
    },
    [isDragging, handleInteraction],
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleLightnessChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onColorSelect(selectedHue, selectedSaturation, parseInt(e.target.value));
    },
    [onColorSelect, selectedHue, selectedSaturation],
  );

  // Calculate indicator position from hue and saturation
  const indicatorAngle = ((selectedHue - 90) * Math.PI) / 180;
  const indicatorRadius = (selectedSaturation / 100) * 140; // 140 = half of 280px
  const indicatorX = 140 + indicatorRadius * Math.cos(indicatorAngle);
  const indicatorY = 140 + indicatorRadius * Math.sin(indicatorAngle);

  const currentHex = hslToHex(selectedHue, selectedSaturation, selectedLightness);
  const currentName = getColorName(selectedHue, selectedSaturation, selectedLightness);

  return (
    <div className="color-wheel-container">
      <div className="color-wheel-wrapper">
        <div
          ref={wheelRef}
          className="color-wheel"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />
        <div
          className="wheel-indicator"
          style={{
            left: `${indicatorX}px`,
            top: `${indicatorY}px`,
            backgroundColor: currentHex,
          }}
        />
      </div>

      <div className="brightness-slider-container">
        <div className="brightness-label">
          <span>어두운</span>
          <span>밝은</span>
        </div>
        <input
          type="range"
          className="brightness-slider"
          min={15}
          max={90}
          value={selectedLightness}
          onChange={handleLightnessChange}
          style={{
            background: `linear-gradient(to right, hsl(${selectedHue}, ${selectedSaturation}%, 15%), hsl(${selectedHue}, ${selectedSaturation}%, 55%), hsl(${selectedHue}, ${selectedSaturation}%, 90%))`,
          }}
        />
      </div>

      <div className="color-preview">
        <div
          className="color-preview-circle"
          style={{ backgroundColor: currentHex }}
        />
        <div>
          <div className="color-preview-name">{currentName}</div>
          <div className="color-preview-hex">{currentHex}</div>
        </div>
      </div>
    </div>
  );
};
