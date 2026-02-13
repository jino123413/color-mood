export type Screen = 'home' | 'reveal' | 'result' | 'palette' | 'analysis';

export interface ColorEntry {
  date: string;        // 'YYYY-MM-DD'
  hue: number;         // 0-360
  saturation: number;  // 0-100
  lightness: number;   // 0-100
  hex: string;         // '#RRGGBB'
  colorName: string;   // poetic Korean name
}

export interface StreakData {
  currentStreak: number;
  lastDate: string;
}

export interface ColorStats {
  totalEntries: number;
  hueDistribution: Record<string, number>;  // HueZone name -> count
  topColors: { hex: string; name: string; count: number }[];
  dominantZone: string;
}

export type HueZone =
  | '불꽃' | '석양' | '꿀' | '햇살' | '새싹' | '숲'
  | '바다' | '하늘' | '새벽' | '보라' | '매화' | '벚꽃';

export interface ColorNameEntry {
  zone: HueZone;
  hueRange: [number, number];
  modifier: string;
  name: string;
}
