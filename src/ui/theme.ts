// Keys match the pathway folder names used by the design docs and card files.
export const pathwayColors = {
  fool: '#9677C3',
  error: '#1E2F5D',
  door: '#52B1CA',
  visionary: '#B0E4FB',
  sun: '#DAB070',
  tyrant: '#6E99E3',
  'white-tower': '#466AC8',
  'hanged-man': '#E95652',
  darkness: '#4F619F',
  death: '#E1DCAF',
  'twilight-giant': '#EE936C',
  demoness: '#EE9DC8',
  'red-priest': '#BC352D',
  hermit: '#7D4ABB',
  paragon: '#EDBD81',
  'wheel-of-fortune': '#71A2C5',
  mother: '#8CD5B5',
  moon: '#F4848E',
  abyss: '#F4684E',
  chained: '#534287',
  'black-emperor': '#6B89E8',
  justiciar: '#A97338',
} as const;

export function symbol(id: keyof typeof pathwayColors, style: 'color' | 'line') {
  return new URL(`../art/pathways/${id}/symbols/${style}.webp`, import.meta.url).href;
}

export function potion(id: keyof typeof pathwayColors, sequence: number) {
  return new URL(`../art/pathways/${id}/potions/${sequence}.webp`, import.meta.url).href;
}

// Names match the wiki's cropped images. Face is how far across the image the face sits, in percent.
export const pathwayCharacters: Partial<Record<keyof typeof pathwayColors, { name: string; face: number }>> = {
  fool: { name: 'Klein Moretti(Black Suit)', face: 50 },
  error: { name: 'Amon', face: 26 },
  door: { name: 'Fors Wall', face: 43 },
  visionary: { name: 'Audrey Hall', face: 63 },
  sun: { name: 'Derrick Berg', face: 69 },
  tyrant: { name: 'Alger Wilson', face: 60 },
  'white-tower': { name: 'Edwina Edwards', face: 47 },
  'hanged-man': { name: 'Sasrir', face: 51 },
  darkness: { name: 'Leonard Mitchell', face: 51 },
  death: { name: 'Azik Eggers', face: 45 },
  'twilight-giant': { name: 'Colin Iliad', face: 24 },
  demoness: { name: 'Trissy', face: 56 },
  'red-priest': { name: 'Sauron-Einhorn-Medici', face: 46 },
  hermit: { name: 'Cattleya', face: 45 },
  'wheel-of-fortune': { name: 'Ouroboros', face: 40 },
  moon: { name: 'Emlyn White', face: 53 },
  chained: { name: 'Sharron', face: 55 },
  'black-emperor': { name: 'Roselle Gustav', face: 38 },
  justiciar: { name: 'Xio Derecha', face: 38 },
};

export function character(id: keyof typeof pathwayColors) {
  return new URL(`../art/pathways/${id}/character.webp`, import.meta.url).href;
}
