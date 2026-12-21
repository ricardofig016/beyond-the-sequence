import { createDeck, STARTING_DECK } from './deck.ts';
import type { Deck } from './deck.ts';

export const pathways = [
  { id: 'twilight-giant', name: 'Twilight Giant', archetype: 'Combat', sequences: { 9: 'Warrior', 8: 'Pugilist' } },
  { id: 'visionary', name: 'Visionary', archetype: 'Control', sequences: { 9: 'Spectator', 8: 'Telepathist' } },
  { id: 'hermit', name: 'Hermit', archetype: 'Mysticism', sequences: { 9: 'Mystery Pryer', 8: 'Melee Scholar' } },
] as const;

export type Pathway = (typeof pathways)[number];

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
  readonly health: number;
  readonly stability: number;
  readonly money: number;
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
export const REST_HEALING = 10;

export function startRoute(pathwayId: Pathway['id']): RouteRun {
  const pathway = pathways.find(({ id }) => id === pathwayId);
  if (!pathway) throw new RangeError(`Unknown pathway: ${pathwayId}`);

  return {
    pathway, health: MAX_HEALTH, stability: 100, money: 100,
    deck: createDeck(STARTING_DECK),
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
  const { active, pathway, stability, money, deck, cleared } = run;
  const { room } = active;
  if (action !== (room.kind === 'safe-haven' ? 'rest' : 'clear')) return run;

  const health = room.kind === 'safe-haven'
    ? Math.min(MAX_HEALTH, run.health + REST_HEALING)
    : run.health - (room.healthCost ?? 0);
  const resources = { pathway, health, stability, money, deck };

  if (active.children.length === 0) return { ...resources, phase: 'advanced', sequence: 8 };
  return { ...resources, phase: 'map', sequence: 9, current: active, cleared: [...cleared, active.id] };
}

export function nodeStatus(run: Extract<RouteRun, { phase: 'map' }>, node: MapNode) {
  if (node.id === run.current.id) return 'current';
  if (run.cleared.includes(node.id)) return 'cleared';
  if (run.current.children.some(({ id }) => id === node.id)) return 'available';
  return 'unavailable';
}
