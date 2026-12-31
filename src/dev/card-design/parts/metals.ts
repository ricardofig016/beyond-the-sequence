// Colourways for the Sequence emblems. Each has one look per canon tier, rank rising with brightness.
import { oklab } from '../pathway.ts';

export const metals = {
  muted: { label: 'Ascension, muted' },
  ascent: { label: 'Ascension' },
  enamel: { label: 'Inlaid enamel' },
  nacre: { label: 'Spirit nacre' },
  witchlight: { label: 'Witchlight' },
  silver: { label: 'Tarnished silver', tiers: [['#8d8983', '#38332f'], ['#b4bcc0', '#4b555c'], ['#d9e2e8', '#66737f'], ['#f7fbff', '#8c9aab']] },
  moon: { label: 'Crimson moon', tiers: [['#7d6a6a', '#2a1a1c'], ['#a9545a', '#3c1117'], ['#d9545c', '#63101c'], ['#ffa9a0', '#a8182a']] },
  spirit: { label: 'Spirit violet', tiers: [['#857c90', '#2c2636'], ['#9b86c4', '#382657'], ['#c0a2f2', '#52308c'], ['#efe4ff', '#8259c9']] },
  verdigris: { label: 'Verdigris', tiers: [['#7c7a64', '#2b2a1f'], ['#7fa593', '#23443b'], ['#9fd8c6', '#27695e'], ['#e2fff2', '#3f9d8a']] },
  gold: { label: 'Old gold', tiers: [['#a7a29d', '#47423f'], ['#f4f7fa', '#76818d'], ['#ffe7a0', '#9a6a1c'], ['#fff6cf', '#c08a24']] },
} as const;

export type Metal = keyof typeof metals;

export const isMetal = (id: unknown): id is Metal => typeof id === 'string' && Object.hasOwn(metals, id);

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

const mix = (a: string, share: number, b: string) => `color-mix(in oklab, ${a} ${share}%, ${b})`;
const even = (...colors: string[]): [number, string][] => colors.map((color, i) => [i / (colors.length - 1), color]);

export function tierPaint(metal: Metal, tier: number, pathway: string): TierPaint {
  // Dark pathways such as Error vanish on a dark table, so their light tones start from a lifted colour.
  const lightness = oklab(pathway)[0];
  const lit = lightness < .68 ? mix('#fff', Math.round((.68 - lightness) * 130), pathway) : pathway;
  const edge = '#120c08';

  if (metal === 'muted') {
    // The pathway colour is greyed towards pewter, and even the Angel tier stops well short of white.
    const soft = mix(lit, 62, '#8d8a90');
    return [
      { stops: even(mix(soft, 25, '#7f5a40'), mix(pathway, 15, '#402616'), mix(soft, 20, '#5f3f2a'), '#24150c'), edge, mark: mix(soft, 35, '#96795f'), halo: '' },
      { stops: even(mix(soft, 40, '#9d8270'), mix(pathway, 35, '#4a382f'), mix(soft, 45, '#77655c'), '#2a201c'), edge, bevel: { color: mix(soft, 35, '#ad947f'), width: 1.5 }, mark: mix(soft, 50, '#ab998a'), halo: '' },
      { stops: even(mix(soft, 65, '#b4b2b8'), mix(soft, 70, '#4d4b54'), mix(pathway, 45, '#2e2c35'), mix(soft, 55, '#8f8d96'), '#34323a'), edge, bevel: { color: mix(soft, 45, '#b9b8bf'), width: 1.5 }, collar: { color: mix(soft, 80, '#55525c'), width: 2.5 }, mark: mix(soft, 55, '#c4c3c9'), halo: '' },
      { stops: even(mix(soft, 45, '#d2d0d4'), mix(soft, 80, '#77747e'), mix(soft, 60, '#b9b8bf'), mix(pathway, 45, '#45434d')), edge, bevel: { color: mix(soft, 35, '#d8d6da'), width: 2 }, collar: { color: mix(soft, 85, '#6a6772'), width: 3 }, mark: mix(soft, 40, '#d9d7db'), halo: mix(soft, 35, '#dedbd4') },
    ][tier];
  }

  if (metal === 'ascent') {
    // Browned, oxidised metal that is polished clean as the Sequence climbs, ending silver-bright.
    return [
      { stops: even(mix(lit, 30, '#93603a'), mix(pathway, 20, '#4a2b17'), mix(lit, 25, '#6e4427'), '#26150b'), edge, mark: mix(lit, 40, '#b08a68'), halo: '' },
      { stops: even(mix(lit, 55, '#c49a78'), mix(pathway, 55, '#5b4034'), mix(lit, 60, '#8d7264'), '#2f221d'), edge, bevel: { color: mix(lit, 45, '#d9b695'), width: 2 }, mark: mix(lit, 65, '#d8c0aa'), halo: '' },
      { stops: [[0, mix(lit, 20, '#fff')], [.3, mix(lit, 75, '#c9ccd4')], [.55, mix(pathway, 65, '#2c2a33')], [.72, mix(lit, 45, '#eef0f5')], [1, mix(pathway, 55, '#45434d')]] as [number, string][], edge, bevel: { color: '#f4f6fb', width: 2 }, collar: { color: lit, width: 3 }, mark: mix(lit, 45, '#fff'), halo: '' },
      { stops: [[0, '#fff'], [.28, mix(lit, 30, '#fff')], [.48, lit], [.62, '#fff'], [.8, mix(lit, 55, '#dfe6f4')], [1, mix(pathway, 75, '#55586a')]] as [number, string][], edge, bevel: { color: '#fff', width: 2.5 }, collar: { color: lit, width: 4 }, mark: '#fff', halo: mix(lit, 22, '#fff') },
    ][tier];
  }

  if (metal === 'enamel') {
    // Jewel-deep pathway glass in a bright silver rim: two materials, both polished further with rank.
    const rim = [['#8a817a', '#2e2825'], ['#c3c3c4', '#45464b'], ['#e3e8ee', '#626b78'], ['#fff', '#8b93a6']][tier];
    const l = [.34, .43, .52, .6][tier];
    const jewel = (dl: number) => `oklch(from ${pathway} ${l + dl} calc(c * 1.5 + .025) h)`;
    const glass: [string, string, string] = [jewel([.08, .14, .22, .34][tier]), jewel(0), jewel(-.22)];
    return {
      stops: even(rim[0], rim[1], rim[0], rim[1]), edge, enamel: glass,
      collar: { color: rim[0], width: [2, 3, 3.5, 4][tier] },
      mark: glass[0], halo: `oklch(from ${pathway} .86 calc(c + .03) h)`,
    };
  }

  if (metal === 'nacre') {
    // Mother-of-pearl sheen: the pathway's hue and its neighbours, dull at first, then luminous.
    const l = [.46, .6, .74, .84][tier];
    const c = [.045, .085, .12, .13][tier];
    const hue = (turn: number, dl = 0) => `oklch(from ${pathway} ${l + dl} ${c} calc(h + ${turn}))`;
    return {
      stops: even(hue(-95, .08), hue(0, -.14), hue(-45, .06), tier === 3 ? '#fff' : hue(0, -.08), hue(45), hue(-30, -.2)),
      edge,
      bevel: tier ? { color: hue(-70, .14), width: tier === 3 ? 3 : 2 } : undefined,
      collar: tier > 1 ? { color: hue(0, .06), width: 3 } : undefined,
      mark: hue(-30, .12), halo: `oklch(from ${pathway} .94 .07 h)`,
    };
  }

  if (metal === 'witchlight') {
    // Black iron lit from inside by the pathway: a fire behind the symbol and a lit edge, both growing with rank.
    const fire = (l: number) => `oklch(from ${pathway} ${l} calc(c * 1.4 + .03) h)`;
    const rim = fire([.52, .64, .76, .86][tier]);
    return {
      // The symbol covers the middle up to about .55. Outside it the fire cools into iron, reaching further with rank.
      stops: [
        [.55, fire([.45, .66, .82, .99][tier])],
        [[.6, .66, .72, .78][tier], fire([.26, .42, .55, .68][tier])],
        [[.66, .75, .85, .95][tier], '#1c1522'],
        [1, '#0f0c13'],
      ],
      radial: true, edge: rim, edgeWidth: [2.5, 3, 3, 3][tier],
      collar: { color: rim, width: [1.5, 2.5, 3, 3.5][tier] },
      mark: rim, halo: fire(.9),
    };
  }
  const [light, dark] = metals[metal].tiers[tier];
  return { stops: even(light, dark), edge, mark: metal === 'gold' && tier >= 2 ? '#fff' : light, halo: metals[metal].tiers[3][0] };
}
