import type { CardModel } from '../model.ts';

export const GENERIC = '#8b8682';

/** One colour per pathway, or grey for a generic card. */
export const colorsOf = (card: CardModel) => (card.pathways.length ? card.pathways.map((pathway) => pathway.color) : [GENERIC]);

/** Hard-edged bands, so a card from several pathways shows each colour. */
export function bands(colors: string[], angle = 180) {
  const step = 100 / colors.length;
  return `linear-gradient(${angle}deg, ${colors.map((color, i) => `${color} ${i * step}% ${(i + 1) * step}%`).join(', ')})`;
}

export const roman = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
