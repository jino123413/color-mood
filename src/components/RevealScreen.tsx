import { useState, useEffect } from 'react';
import { getContrastColor } from '../utils/color-utils';

interface RevealScreenProps {
  hex: string;
  colorName: string;
  onComplete: () => void;
}

export const RevealScreen = ({ hex, colorName, onComplete }: RevealScreenProps) => {
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const contrastColor = getContrastColor(hex);

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase(2), 1200);
    const timer2 = setTimeout(() => setPhase(3), 2000);
    const timer3 = setTimeout(onComplete, 2800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <div className="reveal-screen">
      {/* Phase 1: Drop */}
      <div className="reveal-drop" style={{ backgroundColor: hex }} />

      {/* Phase 2: Splash rings */}
      {phase >= 2 && (
        <>
          <div className="reveal-splash active" style={{ backgroundColor: hex }} />
          <div className="reveal-splash active" style={{ backgroundColor: hex }} />
          <div className="reveal-splash active" style={{ backgroundColor: hex }} />
        </>
      )}

      {/* Phase 2: Background fill */}
      {phase >= 2 && (
        <div
          className={`reveal-bg ${phase >= 2 ? 'active' : ''}`}
          style={{ backgroundColor: hex }}
        />
      )}

      {/* Phase 3: Name reveal */}
      {phase >= 3 && (
        <div
          className={`reveal-name ${phase >= 3 ? 'active' : ''}`}
          style={{ color: contrastColor }}
        >
          {colorName}
        </div>
      )}
    </div>
  );
};
