import type { HueZone, ColorNameEntry } from '../types';

export const HUE_ZONES: { zone: HueZone; range: [number, number] }[] = [
  { zone: '불꽃', range: [0, 30] },
  { zone: '석양', range: [30, 60] },
  { zone: '꿀', range: [60, 90] },
  { zone: '햇살', range: [90, 120] },
  { zone: '새싹', range: [120, 150] },
  { zone: '숲', range: [150, 180] },
  { zone: '바다', range: [180, 210] },
  { zone: '하늘', range: [210, 240] },
  { zone: '새벽', range: [240, 270] },
  { zone: '보라', range: [270, 300] },
  { zone: '매화', range: [300, 330] },
  { zone: '벚꽃', range: [330, 360] },
];

// 12 zones x 5 variants (맑은, 깊은, 부드러운, 은은한, 선명한) = 60 names
export const COLOR_NAMES: ColorNameEntry[] = [
  // 불꽃 (0-30)
  { zone: '불꽃', hueRange: [0, 30], modifier: '맑은', name: '맑은 불꽃' },
  { zone: '불꽃', hueRange: [0, 30], modifier: '깊은', name: '깊은 장미' },
  { zone: '불꽃', hueRange: [0, 30], modifier: '부드러운', name: '부드러운 살구' },
  { zone: '불꽃', hueRange: [0, 30], modifier: '은은한', name: '은은한 노을' },
  { zone: '불꽃', hueRange: [0, 30], modifier: '선명한', name: '선명한 열정' },

  // 석양 (30-60)
  { zone: '석양', hueRange: [30, 60], modifier: '맑은', name: '맑은 귤빛' },
  { zone: '석양', hueRange: [30, 60], modifier: '깊은', name: '깊은 호박' },
  { zone: '석양', hueRange: [30, 60], modifier: '부드러운', name: '부드러운 복숭아' },
  { zone: '석양', hueRange: [30, 60], modifier: '은은한', name: '은은한 모래' },
  { zone: '석양', hueRange: [30, 60], modifier: '선명한', name: '선명한 석양' },

  // 꿀 (60-90)
  { zone: '꿀', hueRange: [60, 90], modifier: '맑은', name: '맑은 레몬' },
  { zone: '꿀', hueRange: [60, 90], modifier: '깊은', name: '깊은 꿀빛' },
  { zone: '꿀', hueRange: [60, 90], modifier: '부드러운', name: '부드러운 크림' },
  { zone: '꿀', hueRange: [60, 90], modifier: '은은한', name: '은은한 밀짚' },
  { zone: '꿀', hueRange: [60, 90], modifier: '선명한', name: '선명한 금빛' },

  // 햇살 (90-120)
  { zone: '햇살', hueRange: [90, 120], modifier: '맑은', name: '맑은 풀잎' },
  { zone: '햇살', hueRange: [90, 120], modifier: '깊은', name: '깊은 올리브' },
  { zone: '햇살', hueRange: [90, 120], modifier: '부드러운', name: '부드러운 연두' },
  { zone: '햇살', hueRange: [90, 120], modifier: '은은한', name: '은은한 봄안개' },
  { zone: '햇살', hueRange: [90, 120], modifier: '선명한', name: '선명한 햇살' },

  // 새싹 (120-150)
  { zone: '새싹', hueRange: [120, 150], modifier: '맑은', name: '맑은 새싹' },
  { zone: '새싹', hueRange: [120, 150], modifier: '깊은', name: '깊은 이끼' },
  { zone: '새싹', hueRange: [120, 150], modifier: '부드러운', name: '부드러운 민트' },
  { zone: '새싹', hueRange: [120, 150], modifier: '은은한', name: '은은한 이슬' },
  { zone: '새싹', hueRange: [120, 150], modifier: '선명한', name: '선명한 비취' },

  // 숲 (150-180)
  { zone: '숲', hueRange: [150, 180], modifier: '맑은', name: '맑은 청옥' },
  { zone: '숲', hueRange: [150, 180], modifier: '깊은', name: '깊은 숲속' },
  { zone: '숲', hueRange: [150, 180], modifier: '부드러운', name: '부드러운 옥색' },
  { zone: '숲', hueRange: [150, 180], modifier: '은은한', name: '은은한 안개숲' },
  { zone: '숲', hueRange: [150, 180], modifier: '선명한', name: '선명한 에메랄드' },

  // 바다 (180-210)
  { zone: '바다', hueRange: [180, 210], modifier: '맑은', name: '맑은 파도' },
  { zone: '바다', hueRange: [180, 210], modifier: '깊은', name: '깊은 심해' },
  { zone: '바다', hueRange: [180, 210], modifier: '부드러운', name: '부드러운 물결' },
  { zone: '바다', hueRange: [180, 210], modifier: '은은한', name: '은은한 수면' },
  { zone: '바다', hueRange: [180, 210], modifier: '선명한', name: '선명한 산호초' },

  // 하늘 (210-240)
  { zone: '하늘', hueRange: [210, 240], modifier: '맑은', name: '맑은 하늘' },
  { zone: '하늘', hueRange: [210, 240], modifier: '깊은', name: '깊은 밤하늘' },
  { zone: '하늘', hueRange: [210, 240], modifier: '부드러운', name: '부드러운 구름' },
  { zone: '하늘', hueRange: [210, 240], modifier: '은은한', name: '은은한 물안개' },
  { zone: '하늘', hueRange: [210, 240], modifier: '선명한', name: '선명한 코발트' },

  // 새벽 (240-270)
  { zone: '새벽', hueRange: [240, 270], modifier: '맑은', name: '맑은 새벽빛' },
  { zone: '새벽', hueRange: [240, 270], modifier: '깊은', name: '깊은 자정' },
  { zone: '새벽', hueRange: [240, 270], modifier: '부드러운', name: '부드러운 라벤더' },
  { zone: '새벽', hueRange: [240, 270], modifier: '은은한', name: '은은한 여명' },
  { zone: '새벽', hueRange: [240, 270], modifier: '선명한', name: '선명한 울트라마린' },

  // 보라 (270-300)
  { zone: '보라', hueRange: [270, 300], modifier: '맑은', name: '맑은 보라' },
  { zone: '보라', hueRange: [270, 300], modifier: '깊은', name: '깊은 자수정' },
  { zone: '보라', hueRange: [270, 300], modifier: '부드러운', name: '부드러운 라일락' },
  { zone: '보라', hueRange: [270, 300], modifier: '은은한', name: '은은한 달빛' },
  { zone: '보라', hueRange: [270, 300], modifier: '선명한', name: '선명한 아메시스트' },

  // 매화 (300-330)
  { zone: '매화', hueRange: [300, 330], modifier: '맑은', name: '맑은 매화' },
  { zone: '매화', hueRange: [300, 330], modifier: '깊은', name: '깊은 자주' },
  { zone: '매화', hueRange: [300, 330], modifier: '부드러운', name: '부드러운 분홍안개' },
  { zone: '매화', hueRange: [300, 330], modifier: '은은한', name: '은은한 목련' },
  { zone: '매화', hueRange: [300, 330], modifier: '선명한', name: '선명한 마젠타' },

  // 벚꽃 (330-360)
  { zone: '벚꽃', hueRange: [330, 360], modifier: '맑은', name: '맑은 벚꽃' },
  { zone: '벚꽃', hueRange: [330, 360], modifier: '깊은', name: '깊은 와인' },
  { zone: '벚꽃', hueRange: [330, 360], modifier: '부드러운', name: '부드러운 분꽃' },
  { zone: '벚꽃', hueRange: [330, 360], modifier: '은은한', name: '은은한 홍조' },
  { zone: '벚꽃', hueRange: [330, 360], modifier: '선명한', name: '선명한 루비' },
];

// 12 gray names for very low saturation, based on lightness
const GRAY_NAMES: { range: [number, number]; name: string }[] = [
  { range: [0, 5], name: '깊은 먹빛' },
  { range: [5, 15], name: '고요한 밤' },
  { range: [15, 25], name: '그윽한 잿빛' },
  { range: [25, 35], name: '차분한 돌빛' },
  { range: [35, 45], name: '묵직한 연기' },
  { range: [45, 55], name: '포근한 회색' },
  { range: [55, 65], name: '은빛 안개' },
  { range: [65, 75], name: '부드러운 연무' },
  { range: [75, 82], name: '하얀 물결' },
  { range: [82, 88], name: '맑은 솜사탕' },
  { range: [88, 95], name: '순수한 눈꽃' },
  { range: [95, 101], name: '빛나는 진주' },
];

function getModifier(s: number, l: number): string {
  // Very high saturation + mid lightness = 선명한
  if (s >= 80 && l >= 40 && l <= 60) return '선명한';
  // High saturation + mid lightness = 맑은
  if (s >= 50 && l >= 40 && l <= 65) return '맑은';
  // High saturation + low lightness = 깊은
  if (s >= 50 && l < 40) return '깊은';
  // Mid saturation + high lightness = 부드러운
  if (s >= 20 && l > 65) return '부드러운';
  // Low saturation = 은은한
  return '은은한';
}

export function getColorName(h: number, s: number, l: number): string {
  // Very low saturation -> gray names
  if (s < 15) {
    for (const gray of GRAY_NAMES) {
      if (l >= gray.range[0] && l < gray.range[1]) {
        return gray.name;
      }
    }
    return '은빛 안개';
  }

  const modifier = getModifier(s, l);

  // Normalize hue to 0-360
  const normalizedHue = ((h % 360) + 360) % 360;

  // Find matching color name
  const match = COLOR_NAMES.find((entry) => {
    const [min, max] = entry.hueRange;
    const inRange = normalizedHue >= min && normalizedHue < max;
    return inRange && entry.modifier === modifier;
  });

  if (match) return match.name;

  // Fallback: find zone and use first available name
  for (const zone of HUE_ZONES) {
    if (normalizedHue >= zone.range[0] && normalizedHue < zone.range[1]) {
      const fallback = COLOR_NAMES.find(
        (entry) => entry.zone === zone.zone && entry.modifier === '맑은',
      );
      return fallback?.name ?? `${zone.zone}빛`;
    }
  }

  return '맑은 불꽃';
}
