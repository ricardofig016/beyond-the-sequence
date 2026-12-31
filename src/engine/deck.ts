import type { CardId } from '../content/cards';
import type { Pathway } from '../content/pathways.ts';

export interface CardInstance {
  readonly id: string;
  readonly cardId: CardId;
}

export type Deck = readonly CardInstance[];

export const STARTING_DECK: readonly CardId[] = [
  'punch', 'punch', 'revolver', 'caution', 'caution', 'insight', 'insight',
];

export function startingCards(pathway: Pathway): readonly CardId[] {
  return [...STARTING_DECK, ...(pathway.startingCards ?? [])];
}

// Each copy needs its own instance ID so piles and animations can track one card among duplicates.
export function createDeck(cardIds: readonly CardId[]): Deck {
  const copies = new Map<CardId, number>();
  return cardIds.map((cardId) => {
    const copy = (copies.get(cardId) ?? 0) + 1;
    copies.set(cardId, copy);
    return { id: `${cardId}-${copy}`, cardId };
  });
}
