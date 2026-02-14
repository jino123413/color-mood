import { useState, useEffect, useCallback, useMemo } from 'react';
import type { ColorEntry, StreakData, ColorStats } from '../types';
import {
  getAllEntries,
  getTodayEntry,
  saveEntry,
  saveYesterdayEntry,
  getStreak,
  getUnlocks,
  setUnlock,
  getStorageMode,
  type StorageMode,
} from '../utils/storage';
import { getTodayString, getYesterdayString } from '../utils/date-utils';
import { calculateColorStats } from '../utils/color-utils';

export function useColorMoodState() {
  const [entries, setEntries] = useState<ColorEntry[]>([]);
  const [todayEntry, setTodayEntry] = useState<ColorEntry | null>(null);
  const [streak, setStreak] = useState<StreakData>({ currentStreak: 0, lastDate: '' });
  const [unlocks, setUnlocks] = useState<{ palette: boolean; analysis: boolean }>({
    palette: false,
    analysis: false,
  });
  const [storageMode, setStorageMode] = useState<StorageMode>('apps-in-toss');
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [allEntries, today, streakData, unlockData] = await Promise.all([
        getAllEntries(),
        getTodayEntry(),
        getStreak(),
        getUnlocks(),
      ]);
      setEntries(allEntries);
      setTodayEntry(today);
      setStreak(streakData);
      setUnlocks(unlockData);
      setStorageMode(getStorageMode());
    } catch (err) {
      console.error('[ColorMood] Load failed:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const addEntry = useCallback(
    async (entry: Omit<ColorEntry, 'date'>) => {
      const fullEntry: ColorEntry = { ...entry, date: getTodayString() };
      await saveEntry(fullEntry);
      await loadAll();
    },
    [loadAll],
  );

  const addYesterdayEntry = useCallback(
    async (entry: Omit<ColorEntry, 'date'>) => {
      const fullEntry: ColorEntry = { ...entry, date: getYesterdayString() };
      await saveYesterdayEntry(fullEntry);
      await loadAll();
    },
    [loadAll],
  );

  const getEntriesForMonth = useCallback(
    (year: number, month: number): ColorEntry[] => {
      const prefix = `${year}-${String(month).padStart(2, '0')}`;
      return entries.filter((e) => e.date.startsWith(prefix));
    },
    [entries],
  );

  const stats: ColorStats = useMemo(() => calculateColorStats(entries), [entries]);

  const unlock = useCallback(
    async (key: 'palette' | 'analysis') => {
      await setUnlock(key);
      await loadAll();
    },
    [loadAll],
  );

  return {
    entries,
    todayEntry,
    streak,
    unlocks,
    storageMode,
    loading,
    addEntry,
    addYesterdayEntry,
    getEntriesForMonth,
    stats,
    unlock,
    reload: loadAll,
  };
}
