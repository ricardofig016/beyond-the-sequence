import { finalSequence } from './convergence.ts';
import { createDeck, startingCards } from './deck.ts';
import type { Deck } from './deck.ts';
import type { Pathway } from '../content/pathways.ts';

type Room = { readonly kind: 'safe-haven' } | { readonly kind: 'placeholder'; readonly healthCost?: number };

export interface MapNode {
  readonly id: string;
  readonly name: string;
  readonly room?: Room;
  readonly children: readonly MapNode[];
}

const finalNode = {
  id: 'final',
  name: 'Final room',
  room: { kind: 'placeholder' },
  children: [],
} as const satisfies MapNode;

export const conceptMap: MapNode = {
  id: 'start',
  name: 'Start',
  children: [
    {
      id: 'left',
      name: 'Placeholder room',
      room: { kind: 'placeholder', healthCost: 20 },
      children: [{
        id: 'haven',
        name: 'Safe Haven',
        room: { kind: 'safe-haven' },
        children: [finalNode],
      }],
    },
    {
      id: 'right',
      name: 'Shortcut room',
      room: { kind: 'placeholder' },
      children: [finalNode],
    },
  ],
};

interface RunResources {
  readonly pathway: Pathway;
  readonly convergence: number;
  readonly health: number;
  readonly stability: number;
  readonly money: number;
  /** Starts at 1 and goes up with each resolved room. */
  readonly floor: number;
  readonly deck: Deck;
}

interface MapProgress {
  readonly current: MapNode;
  readonly cleared: readonly string[];
}

export type RouteRun = RunResources & (
  | (MapProgress & { readonly phase: 'map'; readonly sequence: 9 })
  | (MapProgress & { readonly phase: 'room'; readonly sequence: 9; readonly active: MapNode & { readonly room: Room } })
  | { readonly phase: 'advanced'; readonly sequence: 8 }
);

export const MAX_HEALTH = 100;
export const MAX_STABILITY = 100;
export const MAX_SPIRITUALITY = 3;
export const REST_HEALING = 10;
export const startingResources = { health: MAX_HEALTH, stability: MAX_STABILITY, money: 100 } as const;

export function startRoute(pathway: Pathway, convergence = 0): RouteRun {
  finalSequence(convergence);

  return {
    pathway, convergence, ...startingResources, floor: 1,
    deck: createDeck(startingCards(pathway)),
    phase: 'map', sequence: 9, current: conceptMap, cleared: [conceptMap.id],
  };
}

export function enterRoom(run: RouteRun, nodeId: string): RouteRun {
  if (run.phase !== 'map') return run;
  const next = run.current.children.find((node) => node.id === nodeId && !run.cleared.includes(node.id));
  if (!next?.room) return run;

  return { ...run, phase: 'room', active: { ...next, room: next.room } };
}

export function resolveRoom(run: RouteRun, nodeId: string, action: 'rest' | 'clear'): RouteRun {
  if (run.phase !== 'room' || run.active.id !== nodeId) return run;
  const { active, pathway, convergence, stability, money, deck, cleared } = run;
  const { room } = active;
  if (action !== (room.kind === 'safe-haven' ? 'rest' : 'clear')) return run;

  const health = room.kind === 'safe-haven'
    ? Math.min(MAX_HEALTH, run.health + REST_HEALING)
    : run.health - (room.healthCost ?? 0);
  const resources = { pathway, convergence, health, stability, money, floor: run.floor + 1, deck };

  if (active.children.length === 0) return { ...resources, phase: 'advanced', sequence: 8 };
  return { ...resources, phase: 'map', sequence: 9, current: active, cleared: [...cleared, active.id] };
}

export function nodeStatus(run: Extract<RouteRun, { phase: 'map' }>, node: MapNode) {
  if (node.id === run.current.id) return 'current';
  if (run.cleared.includes(node.id)) return 'cleared';
  if (run.current.children.some(({ id }) => id === node.id)) return 'available';
  return 'unavailable';
}
