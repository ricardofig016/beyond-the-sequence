// Colourways for the Sequence emblems: a light and a dark tone for each of the four tiers, rank rising with brightness.
export const metals = {
  silver: { label: 'Tarnished silver', tiers: [['#8d8983', '#38332f'], ['#b4bcc0', '#4b555c'], ['#d9e2e8', '#66737f'], ['#f7fbff', '#8c9aab']] },
  moon: { label: 'Crimson moon', tiers: [['#7d6a6a', '#2a1a1c'], ['#a9545a', '#3c1117'], ['#d9545c', '#63101c'], ['#ffa9a0', '#a8182a']] },
  spirit: { label: 'Spirit violet', tiers: [['#857c90', '#2c2636'], ['#9b86c4', '#382657'], ['#c0a2f2', '#52308c'], ['#efe4ff', '#8259c9']] },
  verdigris: { label: 'Verdigris', tiers: [['#7c7a64', '#2b2a1f'], ['#7fa593', '#23443b'], ['#9fd8c6', '#27695e'], ['#e2fff2', '#3f9d8a']] },
  pathway: { label: 'Pathway', tiers: [[30, 18], [55, 32], [80, 48], [100, 68]] },
  gold: { label: 'Old gold', tiers: [['#a7a29d', '#47423f'], ['#f4f7fa', '#76818d'], ['#ffe7a0', '#9a6a1c'], ['#fff6cf', '#c08a24']] },
} as const;

export type Metal = keyof typeof metals;

export function tierColors(metal: Metal, tier: number, pathway: string): [string, string] {
  if (metal !== 'pathway') return [...metals[metal].tiers[tier]] as [string, string];
  const [light, dark] = metals.pathway.tiers[tier];
  // Low tiers are mostly iron; the pathway's colour takes over as the Sequence rises.
  return [
    `color-mix(in srgb, color-mix(in srgb, ${pathway} 70%, #fff) ${light}%, #7d776f)`,
    `color-mix(in srgb, color-mix(in srgb, ${pathway} 55%, #000) ${dark + 25}%, #26221f)`,
  ];
}
