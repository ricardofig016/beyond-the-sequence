// What Stability can be coloured in the lab. The game uses the first.
import { stability, type VitalColour } from '../../ui/hud/colours.ts';

export const stabilityColours: VitalColour[] = [
  stability,
  { id: 'plum', title: 'Plum', deep: '#330f2d', lit: '#71305f', sign: '#b87aa4' },
  { id: 'indigo', title: 'Indigo violet', deep: '#1b1740', lit: '#46407f', sign: '#928cc2' },
  { id: 'verdigris', title: 'Verdigris', deep: '#0c2a28', lit: '#2e6a61', sign: '#72aa9d' },
  { id: 'blue', title: 'Blue', deep: '#132440', lit: '#35577f', sign: '#85a5cc' },
];
