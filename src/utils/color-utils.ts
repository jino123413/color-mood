import type { HueZone, ColorEntry, ColorStats } from '../types';
import { HUE_ZONES } from '../data/color-names';

export function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;

  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }

  const toHex = (v: number) => {
    const hex = Math.round((v + m) * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function getContrastColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  // Relative luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55 ? '#1A1A2E' : '#FFFFFF';
}

export function getHueZone(hue: number): HueZone {
  const normalized = ((hue % 360) + 360) % 360;
  for (const { zone, range } of HUE_ZONES) {
    if (normalized >= range[0] && normalized < range[1]) {
      return zone;
    }
  }
  return '불꽃';
}

export function calculateColorStats(entries: ColorEntry[]): ColorStats {
  if (entries.length === 0) {
    return {
      totalEntries: 0,
      hueDistribution: {},
      topColors: [],
      dominantZone: '',
    };
  }

  // Count per zone
  const hueDistribution: Record<string, number> = {};
  for (const entry of entries) {
    const zone = getHueZone(entry.hue);
    hueDistribution[zone] = (hueDistribution[zone] || 0) + 1;
  }

  // Find dominant zone
  let dominantZone = '';
  let maxCount = 0;
  for (const [zone, count] of Object.entries(hueDistribution)) {
    if (count > maxCount) {
      maxCount = count;
      dominantZone = zone;
    }
  }

  // Top colors by frequency
  const colorCounts: Record<string, { hex: string; name: string; count: number }> = {};
  for (const entry of entries) {
    const key = entry.hex;
    if (!colorCounts[key]) {
      colorCounts[key] = { hex: entry.hex, name: entry.colorName, count: 0 };
    }
    colorCounts[key].count++;
  }
  const topColors = Object.values(colorCounts)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    totalEntries: entries.length,
    hueDistribution,
    topColors,
    dominantZone,
  };
}

const ZONE_INSIGHTS: Record<string, string> = {
  '불꽃': '열정과 에너지가 넘치는 시기예요',
  '석양': '따뜻하고 풍요로운 감정이 머무는 시기예요',
  '꿀': '밝고 낙관적인 기운이 가득한 시기예요',
  '햇살': '성장과 새로운 시작의 에너지가 느껴지는 시기예요',
  '새싹': '생기 넘치고 희망찬 마음이 피어나는 시기예요',
  '숲': '균형 잡히고 조화로운 시기예요',
  '바다': '차분하고 고요한 감정이 많은 시기예요',
  '하늘': '평화롭고 사색적인 시간을 보내고 있어요',
  '새벽': '깊은 내면의 세계를 탐험하고 있어요',
  '보라': '창의적이고 직관적인 에너지가 풍부해요',
  '매화': '세련되고 독창적인 감성이 빛나는 시기예요',
  '벚꽃': '부드러운 사랑과 감성이 피어나는 시기예요',
};

export function getInsightMessage(dominantZone: string): string {
  return ZONE_INSIGHTS[dominantZone] || '다채로운 감정의 여정을 걷고 있어요';
}
