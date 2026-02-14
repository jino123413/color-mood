import { useState, useEffect, useRef, useCallback } from 'react';
import { getContrastColor } from '../utils/color-utils';

interface RevealScreenProps {
  hex: string;
  colorName: string;
  onComplete: () => void;
}

export const RevealScreen = ({ hex, colorName, onComplete }: RevealScreenProps) => {
  const [phase, setPhase] = useState<1 | 2>(1);
  const contrastColor = getContrastColor(hex);
  const doneRef = useRef(false);

  const completeOnce = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase(2), 450);
    const timer2 = setTimeout(completeOnce, 1040);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [completeOnce]);

  return (
    <div className="reveal-screen" onClick={completeOnce}>
      <div className="reveal-drop" style={{ backgroundColor: hex }} />
      {phase >= 2 ? <div className="reveal-wash active" style={{ backgroundColor: hex }} /> : null}
      {phase >= 2 ? (
        <div className="reveal-copy" style={{ color: contrastColor }}>
          <div className="reveal-name active">{colorName}</div>
        </div>
      ) : null}
      <div className="reveal-skip">탭해서 건너뛰기</div>
    </div>
  );
};
