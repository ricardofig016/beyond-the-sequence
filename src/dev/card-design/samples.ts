import { cardIds, getCardDefinition } from '../../content/cards.ts';
import { challengeTypes, methodNames } from '../../ui/challenges.ts';
import { pathways } from '../../ui/pathwayCatalog';
import { symbol } from '../../ui/theme.ts';
import type { CardModel, PathwayRef } from './model.ts';

export function pathwayRef(id: string, sequence: number): PathwayRef {
  const pathway = pathways.find((entry) => entry.id === id) ?? pathways[0];
  return {
    id: pathway.id,
    name: pathway.name,
    color: pathway.color,
    sequence,
    sequenceName: pathway.sequences[sequence as 9],
    symbol: { color: symbol(pathway.id, 'color'), line: symbol(pathway.id, 'line') },
  };
}

const blank = { art: null, upgraded: false, foreign: false, affordable: true };

export const realCards: CardModel[] = cardIds.map((id) => {
  const card = getCardDefinition(id);
  return {
    ...blank,
    id,
    name: card.name,
    cost: card.cost,
    baseCost: card.cost,
    pathways: (card.origin ?? []).map((origin) => pathwayRef(origin.pathway, origin.sequence)),
    challenges: Object.fromEntries(challengeTypes.flatMap((type) => {
      const effect = card[type];
      if (!effect) return [];
      const methods = ('methods' in effect && effect.methods) || [];
      // A card file being edited may hold a method that does not exist yet.
      return [[type, { text: effect.text ?? '', methods: methods.filter((method) => methodNames.includes(method)) }]];
    })),
  };
});

const sample = (id: string, name: string, cost: number, rest: Partial<CardModel>): CardModel =>
  ({ ...blank, id, name, cost, baseCost: cost, pathways: [], challenges: {}, ...rest });

/** Invented cards that push every part of a design to its limit. */
export const stressCards: { label: string; card: CardModel }[] = [
  { label: 'Generic', card: sample('punch', 'Punch', 1, {
    challenges: { combat: { text: 'Deal 6 damage.', methods: [] }, social: { text: 'Decrease disposition by 1. Draw 1 card.', methods: [] } },
  }) },
  { label: 'One pathway', card: sample('insight', 'Mind Reading', 2, {
    pathways: [pathwayRef('visionary', 9)],
    challenges: { social: { text: 'Reveal every intention. Draw 1 card.', methods: [] }, investigation: { text: '', methods: ['interrogation'] } },
  }) },
  { label: 'Two pathways', card: sample('caution', 'Danger Sense', 0, {
    pathways: [pathwayRef('fool', 9), pathwayRef('red-priest', 8)],
    challenges: { combat: { text: 'Gain 4 block.', methods: [] } },
  }) },
  { label: 'Three pathways', card: sample('revolver', 'Ritual Candle', 3, {
    pathways: [pathwayRef('hermit', 7), pathwayRef('door', 5), pathwayRef('moon', 2)],
    challenges: { investigation: { text: 'Reduce the target’s concealment by 1.', methods: ['divination', 'surveillance'] } },
  }) },
  { label: 'Seven pathways', card: sample('insight', 'Dream Divination', 1, {
    pathways: ['fool', 'door', 'hermit', 'visionary', 'darkness', 'moon', 'wheel-of-fortune'].map((id) => pathwayRef(id, 9)),
    challenges: { investigation: { text: 'Reveal the next intention of every orange node.', methods: ['divination'] } },
  }) },
  { label: 'Longest content', card: sample('insight', 'Psychological Invisibility', 10, {
    pathways: [pathwayRef('wheel-of-fortune', 1)],
    challenges: {
      combat: { text: 'Gain 12 block. Discard 2 cards, then draw 2 cards. Exhaust.', methods: [] },
      social: { text: 'Cancel every intention and decrease disposition by 2 for each one cancelled.', methods: [] },
      investigation: { text: 'Choose an orange node. Cancel its intention and prevent pressure from rising next turn.', methods: ['deduction', 'divination', 'interrogation'] },
    },
  }) },
  { label: 'Methods only', card: sample('caution', 'Tail', 1, {
    challenges: { investigation: { text: '', methods: ['surveillance', 'infiltration'] } },
  }) },
  { label: 'Upgraded, cheaper', card: sample('punch', 'Punch+', 1, {
    cost: 0, upgraded: true,
    challenges: { combat: { text: 'Deal 9 damage.', methods: [] } },
  }) },
  { label: 'Foreign, unaffordable', card: sample('revolver', 'Flame Raven', 2, {
    foreign: true, affordable: false, pathways: [pathwayRef('red-priest', 7)],
    challenges: { combat: { text: 'Deal 14 damage. Lose 2 Stability.', methods: [] } },
  }) },
];
