// What Stability can be coloured. Health is always crimson.
export interface VitalColour {
  id: string;
  title: string;
  /** The liquid in shadow and in the light. */
  deep: string;
  lit: string;
  /** The same colour, light enough for a symbol or a thin line on the dark panel. */
  sign: string;
}

export const health: VitalColour = { id: 'crimson', title: 'Crimson', deep: '#491018', lit: '#8e2a33', sign: '#c9636a' };

export const stabilityColours: VitalColour[] = [
  { id: 'amethyst', title: 'Amethyst', deep: '#27143a', lit: '#654283', sign: '#a98cc4' },
  { id: 'plum', title: 'Plum', deep: '#330f2d', lit: '#71305f', sign: '#b87aa4' },
  { id: 'indigo', title: 'Indigo violet', deep: '#1b1740', lit: '#46407f', sign: '#928cc2' },
  { id: 'verdigris', title: 'Verdigris', deep: '#0c2a28', lit: '#2e6a61', sign: '#72aa9d' },
  { id: 'blue', title: 'Blue', deep: '#132440', lit: '#35577f', sign: '#85a5cc' },
];
