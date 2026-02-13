import { Storage } from '@apps-in-toss/web-framework';
import type { ColorEntry, StreakData } from '../types';
import { getTodayString, getYesterdayString } from './date-utils';

const ENTRIES_KEY = 'color-mood-entries';
const STREAK_KEY = 'color-mood-streak';
const UNLOCKS_KEY = 'color-mood-unlocks';

export async function getAllEntries(): Promise<ColorEntry[]> {
  try {
    const stored = await Storage.getItem(ENTRIES_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {}
  return [];
}

export async function getTodayEntry(): Promise<ColorEntry | null> {
  try {
    const entries = await getAllEntries();
    const today = getTodayString();
    return entries.find((e) => e.date === today) ?? null;
  } catch {}
  return null;
}

export async function saveEntry(entry: ColorEntry): Promise<void> {
  try {
    const entries = await getAllEntries();
    // Replace if same date exists, otherwise push
    const idx = entries.findIndex((e) => e.date === entry.date);
    if (idx >= 0) {
      entries[idx] = entry;
    } else {
      entries.push(entry);
    }
    await Storage.setItem(ENTRIES_KEY, JSON.stringify(entries));
    await updateStreak(entry.date);
  } catch {}
}

export async function saveYesterdayEntry(entry: ColorEntry): Promise<void> {
  const yesterday = getYesterdayString();
  const yesterdayEntry: ColorEntry = { ...entry, date: yesterday };
  try {
    const entries = await getAllEntries();
    const idx = entries.findIndex((e) => e.date === yesterday);
    if (idx >= 0) {
      entries[idx] = yesterdayEntry;
    } else {
      entries.push(yesterdayEntry);
    }
    await Storage.setItem(ENTRIES_KEY, JSON.stringify(entries));
    // Update streak for yesterday, then check today
    await updateStreakForYesterday();
  } catch {}
}

export async function getStreak(): Promise<StreakData> {
  try {
    const stored = await Storage.getItem(STREAK_KEY);
    if (stored) {
      const data: StreakData = JSON.parse(stored);
      const today = getTodayString();
      const yesterday = getYesterdayString();
      if (data.lastDate === today || data.lastDate === yesterday) {
        return data;
      }
    }
  } catch {}
  return { currentStreak: 0, lastDate: '' };
}

async function updateStreak(dateStr: string): Promise<void> {
  try {
    const current = await getStreak();
    const today = getTodayString();
    const yesterday = getYesterdayString();

    if (current.lastDate === today) return;

    let newStreak: number;
    if (current.lastDate === yesterday) {
      newStreak = current.currentStreak + 1;
    } else {
      newStreak = 1;
    }

    await Storage.setItem(
      STREAK_KEY,
      JSON.stringify({ currentStreak: newStreak, lastDate: dateStr }),
    );
  } catch {}
}

async function updateStreakForYesterday(): Promise<void> {
  try {
    const stored = await Storage.getItem(STREAK_KEY);
    const yesterday = getYesterdayString();

    if (stored) {
      const data: StreakData = JSON.parse(stored);
      // If streak was already counting and last was day before yesterday
      const dayBeforeYesterday = new Date();
      dayBeforeYesterday.setDate(dayBeforeYesterday.getDate() - 2);
      const dbyStr = `${dayBeforeYesterday.getFullYear()}-${String(dayBeforeYesterday.getMonth() + 1).padStart(2, '0')}-${String(dayBeforeYesterday.getDate()).padStart(2, '0')}`;

      if (data.lastDate === yesterday) return; // already recorded
      if (data.lastDate === dbyStr) {
        await Storage.setItem(
          STREAK_KEY,
          JSON.stringify({ currentStreak: data.currentStreak + 1, lastDate: yesterday }),
        );
      } else {
        await Storage.setItem(
          STREAK_KEY,
          JSON.stringify({ currentStreak: 1, lastDate: yesterday }),
        );
      }
    } else {
      await Storage.setItem(
        STREAK_KEY,
        JSON.stringify({ currentStreak: 1, lastDate: yesterday }),
      );
    }
  } catch {}
}

export async function getUnlocks(): Promise<{ palette: boolean; analysis: boolean }> {
  try {
    const stored = await Storage.getItem(UNLOCKS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {}
  return { palette: false, analysis: false };
}

export async function setUnlock(key: 'palette' | 'analysis'): Promise<void> {
  try {
    const current = await getUnlocks();
    current[key] = true;
    await Storage.setItem(UNLOCKS_KEY, JSON.stringify(current));
  } catch {}
}
