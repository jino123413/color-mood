import type { HueZone, ColorEntry, ColorStats } from '../types';
import { HUE_ZONES } from '../data/color-names';

export function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;

  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (h < 60) {
    r = c;
    g = x;
  } else if (h < 120) {
    r = x;
    g = c;
  } else if (h < 180) {
    g = c;
    b = x;
  } else if (h < 240) {
    g = x;
    b = c;
  } else if (h < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }

  const toHex = (v: number) => {
    const hex = Math.round((v + m) * 255).toString(16);
    return hex.length === 1 ? `0${hex}` : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function getContrastColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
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
  return HUE_ZONES[0]?.zone ?? '레드';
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

  const hueDistribution: Record<string, number> = {};
  for (const entry of entries) {
    const zone = getHueZone(entry.hue);
    hueDistribution[zone] = (hueDistribution[zone] || 0) + 1;
  }

  let dominantZone = '';
  let maxCount = 0;
  for (const [zone, count] of Object.entries(hueDistribution)) {
    if (count > maxCount) {
      maxCount = count;
      dominantZone = zone;
    }
  }

  const colorCounts: Record<string, { hex: string; name: string; count: number }> = {};
  for (const entry of entries) {
    const key = entry.hex;
    if (!colorCounts[key]) {
      colorCounts[key] = { hex: entry.hex, name: entry.colorName, count: 0 };
    }
    colorCounts[key].count += 1;
  }

  const topColors = Object.values(colorCounts).sort((a, b) => b.count - a.count).slice(0, 5);

  return {
    totalEntries: entries.length,
    hueDistribution,
    topColors,
    dominantZone,
  };
}

const ZONE_INSIGHTS: Record<string, string> = {
  레드: '추진력과 에너지 중심의 선택이 늘고 있어요.',
  오렌지: '가볍고 활동적인 흐름이 이어지고 있어요.',
  옐로우: '밝은 시선으로 일상을 해석하는 날이 많아요.',
  그린: '균형과 회복을 챙기는 선택이 두드러집니다.',
  민트: '새로운 전환과 정리 욕구가 반영되고 있어요.',
  시안: '산뜻하고 유연한 대응이 잘 맞는 상태예요.',
  블루: '집중과 안정 성향이 강하게 나타나고 있어요.',
  인디고: '깊은 몰입과 사고 중심의 패턴이 보입니다.',
  퍼플: '감성과 창의가 활발한 구간이에요.',
  핑크: '섬세함과 표현 욕구가 살아 있는 흐름입니다.',
};

export function getInsightMessage(dominantZone: string): string {
  return ZONE_INSIGHTS[dominantZone] || '색 선택 패턴이 안정적으로 쌓이고 있어요.';
}

export interface ColorMeaning {
  temperature: string;
  energy: string;
  tone: string;
  summary: string;
  action: string;
}

export function describeColorMeaning(hue: number, saturation: number, lightness: number): ColorMeaning {
  const normalizedHue = ((hue % 360) + 360) % 360;

  let temperature = '중립';
  if (normalizedHue < 45 || normalizedHue >= 315) {
    temperature = '따뜻함';
  } else if (normalizedHue >= 170 && normalizedHue < 280) {
    temperature = '차분함';
  } else {
    temperature = '균형감';
  }

  let energy = '중간';
  if (saturation >= 72) {
    energy = '높음';
  } else if (saturation <= 45) {
    energy = '낮음';
  }

  let tone = '안정';
  if (lightness >= 68) {
    tone = '가벼움';
  } else if (lightness <= 38) {
    tone = '깊이감';
  }

  let summary = `${temperature} 기반의 ${tone} 톤으로 감정이 정리되는 흐름입니다.`;
  if (energy === '높음') {
    summary = `${temperature} 에너지와 추진력이 강한 톤입니다. 실행이 잘 붙는 날이에요.`;
  } else if (energy === '낮음') {
    summary = `${temperature} 톤이지만 속도를 낮추고 정리하기 좋은 리듬입니다.`;
  }

  let action = '오늘 할 일 1개를 확정하고 끝까지 밀기';
  if (energy === '높음') {
    action = '중요 작업 1개를 지금 바로 시작하기';
  } else if (energy === '낮음') {
    action = '작업을 15분 단위로 나눠 천천히 진행하기';
  } else if (tone === '가벼움') {
    action = '소통과 정리 성격의 작업을 먼저 처리하기';
  }

  return { temperature, energy, tone, summary, action };
}
