import { useState, useEffect, useCallback } from 'react';
import { DeviceViewport } from './components/DeviceViewport';
import { HomeScreen } from './components/HomeScreen';
import { RevealScreen } from './components/RevealScreen';
import { ResultScreen } from './components/ResultScreen';
import { PaletteScreen } from './components/PaletteScreen';
import { ColorAnalysis } from './components/ColorAnalysis';
import { StreakShield } from './components/StreakShield';
import { useColorMoodState } from './hooks/useColorMoodState';
import { useInterstitialAd } from './hooks/useInterstitialAd';
import { hslToHex } from './utils/color-utils';
import { getColorName } from './data/color-names';
import { getYesterdayString } from './utils/date-utils';
import type { Screen, ColorEntry } from './types';

let shareModule: any = null;
try {
  shareModule = require('@apps-in-toss/web-framework');
} catch {}

const App = () => {
  const {
    entries,
    todayEntry,
    streak,
    unlocks,
    loading,
    stats,
    addEntry,
    addYesterdayEntry,
    getEntriesForMonth,
    unlock,
    reload,
  } = useColorMoodState();

  const { showInterstitialAd } = useInterstitialAd();

  const [screen, setScreen] = useState<Screen>('home');
  const [showStreakShield, setShowStreakShield] = useState(false);
  const [yesterdayMode, setYesterdayMode] = useState(false);

  // Color selection state
  const [selectedHue, setSelectedHue] = useState(270);
  const [selectedSaturation, setSelectedSaturation] = useState(60);
  const [selectedLightness, setSelectedLightness] = useState(55);

  // Current pending entry (for reveal animation)
  const [pendingEntry, setPendingEntry] = useState<ColorEntry | null>(null);

  // Init: check if today already recorded, check streak shield
  useEffect(() => {
    if (loading) return;

    if (todayEntry && !yesterdayMode) {
      setScreen('result');
    }

    // Check streak shield: streak > 0, last record was 2+ days ago
    if (streak.currentStreak > 0) {
      const yesterday = getYesterdayString();
      const hasYesterdayEntry = entries.some((e) => e.date === yesterday);
      if (!hasYesterdayEntry && streak.lastDate !== yesterday) {
        // Streak is at risk
        const timer = setTimeout(() => {
          setShowStreakShield(true);
        }, 1500);
        return () => clearTimeout(timer);
      }
    }
  }, [loading, todayEntry, streak, entries, yesterdayMode]);

  const handleColorSelect = useCallback(
    (hue: number, saturation: number, lightness: number) => {
      setSelectedHue(hue);
      setSelectedSaturation(saturation);
      setSelectedLightness(lightness);
    },
    [],
  );

  const handleConfirm = useCallback(
    (hue: number, saturation: number, lightness: number) => {
      const hex = hslToHex(hue, saturation, lightness);
      const colorName = getColorName(hue, saturation, lightness);

      const entry: ColorEntry = {
        date: '', // will be set by addEntry/addYesterdayEntry
        hue,
        saturation,
        lightness,
        hex,
        colorName,
      };

      setPendingEntry(entry);
      setScreen('reveal');
    },
    [],
  );

  const handleRevealComplete = useCallback(async () => {
    if (!pendingEntry) return;

    if (yesterdayMode) {
      await addYesterdayEntry(pendingEntry);
      setYesterdayMode(false);
    } else {
      await addEntry(pendingEntry);
    }

    setScreen('result');
  }, [pendingEntry, yesterdayMode, addEntry, addYesterdayEntry]);

  const handleViewPalette = useCallback(() => {
    showInterstitialAd({
      onDismiss: () => {
        unlock('palette');
        setScreen('palette');
      },
    });
  }, [showInterstitialAd, unlock]);

  const handleViewAnalysis = useCallback(() => {
    showInterstitialAd({
      onDismiss: () => {
        unlock('analysis');
        setScreen('analysis');
      },
    });
  }, [showInterstitialAd, unlock]);

  const handleStreakShield = useCallback(() => {
    showInterstitialAd({
      onDismiss: () => {
        setShowStreakShield(false);
        setYesterdayMode(true);
        setScreen('home');
      },
    });
  }, [showInterstitialAd]);

  const handleShare = useCallback(() => {
    const entry = todayEntry || pendingEntry;
    if (!entry) return;

    const shareText = `오늘의 감정 색: ${entry.colorName} (${entry.hex})`;

    try {
      if (shareModule?.Share?.shareText) {
        shareModule.Share.shareText({ text: shareText });
      } else if (navigator.share) {
        navigator.share({ text: shareText });
      }
    } catch {}
  }, [todayEntry, pendingEntry]);

  const handleBack = useCallback(() => {
    setScreen('result');
  }, []);

  if (loading) {
    return (
      <div className="app-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <DeviceViewport />
        <div style={{ textAlign: 'center' }}>
          <i className="ri-palette-line" style={{ fontSize: '40px', color: 'var(--primary)', animation: 'pulse 1.5s ease-in-out infinite' }}></i>
        </div>
      </div>
    );
  }

  // Get current month entries for result screen
  const now = new Date();
  const currentMonthEntries = getEntriesForMonth(now.getFullYear(), now.getMonth() + 1);

  // Get the display entry for result screen
  const displayEntry = todayEntry || pendingEntry;

  return (
    <div className="app-container">
      <DeviceViewport />

      {screen === 'home' && (
        <HomeScreen
          streak={streak}
          todayEntry={todayEntry}
          onConfirm={handleConfirm}
          selectedHue={selectedHue}
          selectedSaturation={selectedSaturation}
          selectedLightness={selectedLightness}
          onColorSelect={handleColorSelect}
          yesterdayMode={yesterdayMode}
        />
      )}

      {screen === 'reveal' && pendingEntry && (
        <RevealScreen
          hex={pendingEntry.hex}
          colorName={pendingEntry.colorName}
          onComplete={handleRevealComplete}
        />
      )}

      {screen === 'result' && displayEntry && (
        <ResultScreen
          entry={displayEntry}
          monthEntries={currentMonthEntries}
          onViewPalette={handleViewPalette}
          onViewAnalysis={handleViewAnalysis}
          onShare={handleShare}
        />
      )}

      {screen === 'palette' && (
        <PaletteScreen
          entries={entries}
          getEntriesForMonth={getEntriesForMonth}
          streak={streak.currentStreak}
          onBack={handleBack}
        />
      )}

      {screen === 'analysis' && (
        <ColorAnalysis
          stats={stats}
          entries={entries}
          getEntriesForMonth={getEntriesForMonth}
          onBack={handleBack}
        />
      )}

      {showStreakShield && (
        <StreakShield
          streak={streak.currentStreak}
          onWatch={handleStreakShield}
          onDismiss={() => setShowStreakShield(false)}
        />
      )}
    </div>
  );
};

export default App;
