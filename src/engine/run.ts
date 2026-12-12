// Pure game engine: no DOM, no Svelte, no I/O.

import type { CardId } from '../content/cards';

export interface CardInstance {
  id: string;
  cardId: CardId;
}

export interface Run {
  seed: number;
  turn: number;
  health: number;
  stability: number;
  money: number;
  spirituality: number;
  drawPile: CardInstance[];
  discardPile: CardInstance[];
  hand: CardInstance[];
}

export const HAND_SIZE = 5;
export const MAX_SPIRITUALITY = 3;

const STARTING_DECK: readonly CardId[] = [
  'punch',
  'punch',
  'revolver',
  'caution',
  'caution',
  'insight',
  'insight',
];

// Small seeded PRNG (mulberry32) so a seed always produces the same run.
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: readonly T[], rand: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createRun(seed: number): Run {
  const deck = shuffle(
    STARTING_DECK.map((cardId, index) => ({ id: `${cardId}-${index + 1}`, cardId })),
    mulberry32(seed),
  );
  return {
    seed,
    turn: 1,
    health: 100,
    stability: 100,
    money: 100,
    spirituality: MAX_SPIRITUALITY,
    drawPile: deck.slice(HAND_SIZE),
    discardPile: [],
    hand: deck.slice(0, HAND_SIZE),
  };
}

// Full hand rotation: discard the hand, draw a fresh one, reshuffle the discard when the draw pile runs out.
export function endTurn(run: Run): Run {
  let drawPile = run.drawPile;
  let discardPile = [...run.discardPile, ...run.hand];
  if (drawPile.length < HAND_SIZE) {
    drawPile = [...drawPile, ...shuffle(discardPile, mulberry32(run.seed + run.turn))];
    discardPile = [];
  }
  return {
    ...run,
    turn: run.turn + 1,
    spirituality: MAX_SPIRITUALITY,
    drawPile: drawPile.slice(HAND_SIZE),
    discardPile,
    hand: drawPile.slice(0, HAND_SIZE),
  };
}
