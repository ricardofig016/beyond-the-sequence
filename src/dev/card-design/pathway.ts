import { shownPathway } from '../../ui/card/pathway.ts';
import type { CardModel, PathwayRef } from './model.ts';

export { distance, oklab, shownPathway } from '../../ui/card/pathway.ts';

/** The card as a front should draw it, given every pathway it comes from in `pathways`. */
export function present(card: CardModel, run: PathwayRef): CardModel {
  const shown = shownPathway(card.pathways, run);
  return { ...card, run, origins: card.pathways, pathways: shown ? [shown] : [], foreign: !!shown && shown.id !== run.id };
}
