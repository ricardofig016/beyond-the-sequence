// Pure game engine: no DOM, no Svelte, no I/O.

export interface Card {
  id: string;
  name: string;
  cost: number;
}

export interface Run {
  seed: number;
  turn: number;
  health: number;
  stability: number;
  money: number;
  spirituality: number;
  drawPile: Card[];
  discardPile: Card[];
  hand: Card[];
}

export const HAND_SIZE = 5;
export const MAX_SPIRITUALITY = 3;

const STARTING_DECK: Card[] = [
  { id: 'revolver', name: 'Revolver', cost: 1 },
  { id: 'dodge', name: 'Dodge', cost: 1 },
  { id: 'run', name: 'Run', cost: 1 },
  { id: 'observe', name: 'Observe', cost: 1 },
  { id: 'revolver-2', name: 'Revolver', cost: 1 },
  { id: 'dodge-2', name: 'Dodge', cost: 1 },
  { id: 'run-2', name: 'Run', cost: 1 },
  { id: 'observe-2', name: 'Observe', cost: 1 },
  { id: 'revolver-3', name: 'Revolver', cost: 1 },
  { id: 'dodge-3', name: 'Dodge', cost: 1 },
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
  const deck = shuffle(STARTING_DECK, mulberry32(seed));
  return {
    seed,
    turn: 1,
    health: 20,
    stability: 10,
    money: 0,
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
