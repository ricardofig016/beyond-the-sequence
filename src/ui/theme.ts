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
  return new URL(`../art/symbols/${id}/${style}.webp`, import.meta.url).href;
}
