import { useState, useEffect, useCallback } from 'react';
import { DeviceViewport } from './components/DeviceViewport';
import { HomeScreen } from './components/HomeScreen';
import { RevealScreen } from './components/RevealScreen';
import { ResultScreen } from './components/ResultScreen';
import { PaletteScreen } from './components/PaletteScreen';
import { ColorAnalysis } from './components/ColorAnalysis';
import { StreakShield } from './components/StreakShield';
import { PaletteIcon } from './components/BrandIcons';
import { useColorMoodState } from './hooks/useColorMoodState';
import { useInterstitialAd } from './hooks/useInterstitialAd';
import { hslToHex } from './utils/color-utils';
import { getColorName } from './data/color-names';
import { getTodayString, getYesterdayString } from './utils/date-utils';
import type { Screen, ColorEntry } from './types';

const App = () => {
  const {
    entries,
    todayEntry,
    streak,
    loading,
    stats,
    addEntry,
    addYesterdayEntry,
    getEntriesForMonth,
    unlock,
    storageMode,
  } = useColorMoodState();

  const { showInterstitialAd } = useInterstitialAd();

  const [screen, setScreen] = useState<Screen>('home');
  const [showStreakShield, setShowStreakShield] = useState(false);
  const [yesterdayMode, setYesterdayMode] = useState(false);
  const [allowHomeEdit, setAllowHomeEdit] = useState(false);

  const [selectedHue, setSelectedHue] = useState(270);
  const [selectedSaturation, setSelectedSaturation] = useState(60);
  const [selectedLightness, setSelectedLightness] = useState(55);
  const [pendingEntry, setPendingEntry] = useState<ColorEntry | null>(null);

  useEffect(() => {
    if (loading) return;

    if (todayEntry && !yesterdayMode && !allowHomeEdit && screen === 'home') {
      setScreen('result');
    }

    if (todayEntry) return;

    if (streak.currentStreak > 0) {
      const today = getTodayString();
      const yesterday = getYesterdayString();
      const isBroken = Boolean(streak.lastDate) && streak.lastDate !== today && streak.lastDate !== yesterday;
      if (isBroken) {
        const timer = setTimeout(() => setShowStreakShield(true), 1500);
        return () => clearTimeout(timer);
      }
    }
  }, [loading, todayEntry, streak, yesterdayMode, allowHomeEdit, screen]);

  const handleColorSelect = useCallback((hue: number, saturation: number, lightness: number) => {
    setSelectedHue(hue);
    setSelectedSaturation(saturation);
    setSelectedLightness(lightness);
  }, []);

  const handleConfirm = useCallback((hue: number, saturation: number, lightness: number) => {
    const hex = hslToHex(hue, saturation, lightness);
    const colorName = getColorName(hue, saturation, lightness);
    setPendingEntry({ date: '', hue, saturation, lightness, hex, colorName });
    setScreen('reveal');
  }, []);

  const handleRevealComplete = useCallback(async () => {
    if (!pendingEntry) return;

    if (yesterdayMode) {
      await addYesterdayEntry(pendingEntry);
      setYesterdayMode(false);
    } else {
      await addEntry(pendingEntry);
    }

    setAllowHomeEdit(false);
    setScreen('result');
  }, [pendingEntry, yesterdayMode, addEntry, addYesterdayEntry]);

  const openFeatureWithAd = useCallback(
    (target: 'palette' | 'analysis') => {
      unlock(target);
      setScreen(target);
      showInterstitialAd({ onDismiss: () => {} });
    },
    [showInterstitialAd, unlock],
  );

  const handleViewPalette = useCallback(() => {
    openFeatureWithAd('palette');
  }, [openFeatureWithAd]);

  const handleViewAnalysis = useCallback(() => {
    openFeatureWithAd('analysis');
  }, [openFeatureWithAd]);

  const handleStreakShield = useCallback(() => {
    showInterstitialAd({
      onDismiss: () => {
        setShowStreakShield(false);
        setYesterdayMode(true);
        setAllowHomeEdit(true);
        setScreen('home');
      },
    });
  }, [showInterstitialAd]);

  const handleRepick = useCallback(() => {
    const randomHue = Math.floor(Math.random() * 360);
    const randomSaturation = 52 + Math.floor(Math.random() * 35);
    const randomLightness = 42 + Math.floor(Math.random() * 30);

    setSelectedHue(randomHue);
    setSelectedSaturation(randomSaturation);
    setSelectedLightness(randomLightness);
    setPendingEntry(null);
    setAllowHomeEdit(true);
    setScreen('home');
  }, []);

  const handleBack = useCallback(() => {
    setScreen('result');
  }, []);

  if (loading) {
    return (
      <div className="app-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <DeviceViewport />
        <div style={{ textAlign: 'center' }}>
          <span style={{ display: 'inline-flex', animation: 'pulse 1.5s ease-in-out infinite' }}>
            <PaletteIcon size={40} color="var(--primary)" />
          </span>
        </div>
      </div>
    );
  }

  const now = new Date();
  const currentMonthEntries = getEntriesForMonth(now.getFullYear(), now.getMonth() + 1);
  const displayEntry = todayEntry || pendingEntry;

  const storageModeLabel =
    storageMode === 'apps-in-toss'
      ? '클라우드 저장'
      : storageMode === 'browser-local'
        ? '브라우저 저장'
        : '임시 저장';

  return (
    <div className="app-container">
      <DeviceViewport />

      <div className={`storage-mode-badge ${storageMode}`}>
        {storageModeLabel}
      </div>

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
        <RevealScreen hex={pendingEntry.hex} colorName={pendingEntry.colorName} onComplete={handleRevealComplete} />
      )}

      {screen === 'result' && displayEntry && (
        <ResultScreen
          entry={displayEntry}
          monthEntries={currentMonthEntries}
          allEntries={entries}
          onViewPalette={handleViewPalette}
          onViewAnalysis={handleViewAnalysis}
          onRepick={handleRepick}
        />
      )}

      {screen === 'palette' && (
        <PaletteScreen entries={entries} getEntriesForMonth={getEntriesForMonth} streak={streak.currentStreak} onBack={handleBack} />
      )}

      {screen === 'analysis' && (
        <ColorAnalysis stats={stats} entries={entries} getEntriesForMonth={getEntriesForMonth} onBack={handleBack} />
      )}

      {showStreakShield && (
        <StreakShield streak={streak.currentStreak} onWatch={handleStreakShield} onDismiss={() => setShowStreakShield(false)} />
      )}
    </div>
  );
};

export default App;
