// A card shows at most one of its pathways. This picks it.
import type { CardModel, PathwayRef } from './model.ts';

/** A colour in OKLab, where distance follows how different two colours look. */
export function oklab(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0514 * b);
  const m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b);
  const s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b);
  return [0.2105 * l + 0.7936 * m - 0.0041 * s, 1.978 * l - 2.4286 * m + 0.4506 * s, 0.0259 * l + 0.7828 * m - 0.8087 * s];
}

export const distance = (a: string, b: string) => Math.hypot(...oklab(a).map((v, i) => v - oklab(b)[i]));

/** The run's pathway if the card belongs to it, otherwise the card's pathway that contrasts most with it. */
export function shownPathway(origins: readonly PathwayRef[], run: PathwayRef): PathwayRef | undefined {
  return origins.find((origin) => origin.id === run.id)
    ?? [...origins].sort((a, b) => distance(b.color, run.color) - distance(a.color, run.color))[0];
}

/** The card as a front should draw it, given every pathway it comes from in `pathways`. */
export function present(card: CardModel, run: PathwayRef): CardModel {
  const shown = shownPathway(card.pathways, run);
  return { ...card, run, origins: card.pathways, pathways: shown ? [shown] : [], foreign: !!shown && shown.id !== run.id };
}
