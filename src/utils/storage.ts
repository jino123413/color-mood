import { Storage } from '@apps-in-toss/web-framework';
import type { ColorEntry, StreakData } from '../types';
import { getTodayString, getYesterdayString } from './date-utils';

const ENTRIES_KEY = 'color-mood:v2:entries';
const STREAK_KEY = 'color-mood:v2:streak';
const UNLOCKS_KEY = 'color-mood:v2:unlocks';

export type StorageMode = 'apps-in-toss' | 'browser-local' | 'memory';

const memoryStore = new Map<string, string>();
let currentStorageMode: StorageMode = 'apps-in-toss';
const STORAGE_TIMEOUT_MS = 400;

function hasBrowserLocalStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function setStorageMode(mode: StorageMode) {
  currentStorageMode = mode;
}

export function getStorageMode(): StorageMode {
  return currentStorageMode;
}

async function readItem(key: string): Promise<string | null> {
  try {
    const value = await Promise.race<string | null>([
      Storage.getItem(key),
      new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('storage-read-timeout')), STORAGE_TIMEOUT_MS);
      }),
    ]);
    setStorageMode('apps-in-toss');
    return value ?? null;
  } catch {}

  if (hasBrowserLocalStorage()) {
    try {
      const value = window.localStorage.getItem(key);
      setStorageMode('browser-local');
      return value;
    } catch {}
  }

  setStorageMode('memory');
  return memoryStore.get(key) ?? null;
}

async function writeItem(key: string, value: string): Promise<void> {
  try {
    await Promise.race<void>([
      Storage.setItem(key, value),
      new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('storage-write-timeout')), STORAGE_TIMEOUT_MS);
      }),
    ]);
    setStorageMode('apps-in-toss');
    return;
  } catch {}

  if (hasBrowserLocalStorage()) {
    try {
      window.localStorage.setItem(key, value);
      setStorageMode('browser-local');
      return;
    } catch {}
  }

  memoryStore.set(key, value);
  setStorageMode('memory');
}

export async function getAllEntries(): Promise<ColorEntry[]> {
  try {
    const stored = await readItem(ENTRIES_KEY);
    if (stored) return JSON.parse(stored);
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
    const idx = entries.findIndex((e) => e.date === entry.date);
    if (idx >= 0) {
      entries[idx] = entry;
    } else {
      entries.push(entry);
    }
    await writeItem(ENTRIES_KEY, JSON.stringify(entries));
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
    await writeItem(ENTRIES_KEY, JSON.stringify(entries));
    await updateStreakForYesterday();
  } catch {}
}

export async function getStreak(): Promise<StreakData> {
  try {
    const stored = await readItem(STREAK_KEY);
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

    let newStreak = 1;
    if (current.lastDate === yesterday) {
      newStreak = current.currentStreak + 1;
    }

    await writeItem(
      STREAK_KEY,
      JSON.stringify({ currentStreak: newStreak, lastDate: dateStr }),
    );
  } catch {}
}

async function updateStreakForYesterday(): Promise<void> {
  try {
    const stored = await readItem(STREAK_KEY);
    const yesterday = getYesterdayString();

    if (stored) {
      const data: StreakData = JSON.parse(stored);
      const dayBeforeYesterday = new Date();
      dayBeforeYesterday.setDate(dayBeforeYesterday.getDate() - 2);
      const dbyStr = `${dayBeforeYesterday.getFullYear()}-${String(dayBeforeYesterday.getMonth() + 1).padStart(2, '0')}-${String(dayBeforeYesterday.getDate()).padStart(2, '0')}`;

      if (data.lastDate === yesterday) return;
      if (data.lastDate === dbyStr) {
        await writeItem(
          STREAK_KEY,
          JSON.stringify({ currentStreak: data.currentStreak + 1, lastDate: yesterday }),
        );
      } else {
        await writeItem(
          STREAK_KEY,
          JSON.stringify({ currentStreak: 1, lastDate: yesterday }),
        );
      }
    } else {
      await writeItem(
        STREAK_KEY,
        JSON.stringify({ currentStreak: 1, lastDate: yesterday }),
      );
    }
  } catch {}
}

export async function getUnlocks(): Promise<{ palette: boolean; analysis: boolean }> {
  try {
    const stored = await readItem(UNLOCKS_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return { palette: false, analysis: false };
}

export async function setUnlock(key: 'palette' | 'analysis'): Promise<void> {
  try {
    const current = await getUnlocks();
    current[key] = true;
    await writeItem(UNLOCKS_KEY, JSON.stringify(current));
  } catch {}
}
