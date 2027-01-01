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

export const stability: VitalColour = { id: 'amethyst', title: 'Amethyst', deep: '#27143a', lit: '#654283', sign: '#a98cc4' };
