// The Sequence emblem's colouring, one look per canon tier.
import { oklab } from './pathway.ts';

export interface TierPaint {
  /** Gradient of the frame, as [offset, colour]. */
  stops: [number, string][];
  /** The gradient burns outward from the symbol instead of running down the metal. */
  radial?: boolean;
  /** Outline of the frame. */
  edge: string;
  edgeWidth?: number;
  /** Glass filling the frame, light to dark; the gradient then only paints a rim round it. */
  enamel?: [string, string, string];
  /** A line following the frame inside its rim. */
  bevel?: { color: string; width: number };
  /** Ring round the symbol. */
  collar?: { color: string; width: number };
  /** The pips counting the Sequence within its tier. */
  mark: string;
  /** The halo of Sequence 1. */
  halo: string;
}

export const mix = (a: string, share: number, b: string) => `color-mix(in oklab, ${a} ${share}%, ${b})`;
export const even = (...colors: string[]): [number, string][] => colors.map((color, i) => [i / (colors.length - 1), color]);

/** Low (9 and 8), Mid (7 to 5), Saint (4 and 3), Angel (2 and 1). */
export const tierOf = (sequence: number) => (sequence >= 8 ? 0 : sequence >= 5 ? 1 : sequence >= 3 ? 2 : 3);

/** Dark pathways such as Error vanish on a dark table, so their light tones start from a lifted colour. */
export function lifted(pathway: string) {
  const lightness = oklab(pathway)[0];
  return lightness < .68 ? mix('#fff', Math.round((.68 - lightness) * 130), pathway) : pathway;
}

export const edge = '#120c08';

/** Browned metal climbing to pale pewter, stopping well short of white. */
export function mutedPaint(tier: number, pathway: string): TierPaint {
  const lit = lifted(pathway);
  // The pathway colour is greyed towards pewter, and even the Angel tier stops well short of white.
  const soft = mix(lit, 62, '#8d8a90');
  return [
    { stops: even(mix(soft, 25, '#7f5a40'), mix(pathway, 15, '#402616'), mix(soft, 20, '#5f3f2a'), '#24150c'), edge, mark: mix(soft, 35, '#96795f'), halo: '' },
    { stops: even(mix(soft, 40, '#9d8270'), mix(pathway, 35, '#4a382f'), mix(soft, 45, '#77655c'), '#2a201c'), edge, bevel: { color: mix(soft, 35, '#ad947f'), width: 1.5 }, mark: mix(soft, 50, '#ab998a'), halo: '' },
    { stops: even(mix(soft, 65, '#b4b2b8'), mix(soft, 70, '#4d4b54'), mix(pathway, 45, '#2e2c35'), mix(soft, 55, '#8f8d96'), '#34323a'), edge, bevel: { color: mix(soft, 45, '#b9b8bf'), width: 1.5 }, collar: { color: mix(soft, 80, '#55525c'), width: 2.5 }, mark: mix(soft, 55, '#c4c3c9'), halo: '' },
    { stops: even(mix(soft, 45, '#d2d0d4'), mix(soft, 80, '#77747e'), mix(soft, 60, '#b9b8bf'), mix(pathway, 45, '#45434d')), edge, bevel: { color: mix(soft, 35, '#d8d6da'), width: 2 }, collar: { color: mix(soft, 85, '#6a6772'), width: 3 }, mark: mix(soft, 40, '#d9d7db'), halo: mix(soft, 35, '#dedbd4') },
  ][tier];
}
