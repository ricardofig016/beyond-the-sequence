import { parse } from 'yaml';
import type { SequenceNumber } from '../engine/convergence.ts';

export const archetypes = {
  Combat: 'Overpower the opposition.',
  Control: 'Restrict or manipulate the opposition.',
  Adaptation: 'Circumvent obstacles and exploit opportunities.',
  Mysticism: 'Harness supernatural forces and occult knowledge.',
  Empowerment: 'Develop, enhance and sustain your capabilities.',
} as const;

export type Archetype = keyof typeof archetypes;

export interface Pathway {
  readonly id: string;
  readonly name: string;
  readonly archetype: Archetype;
  /** Position within the roster, which decides the order on the selection screen. */
  readonly order: number;
  readonly earlyPowers: string;
  readonly color: string;
  /** Cards added to the shared starting deck, one entry per copy. */
  readonly startingCards?: readonly string[];
  readonly character?: {
    readonly name: string;
    /** How far across the image the face sits, in percent. */
    readonly face: number;
    /** Canvas that scripts/wiki-art.mjs fits the portrait into. */
    readonly frame?: { readonly width: number; readonly height: number; readonly top: number };
  };
  readonly sequences: Readonly<Record<SequenceNumber, string>>;
}

const isText = (value: unknown) => typeof value === 'string' && value !== '';

/** Takes file contents keyed by path, so that Vite, Node tests and scripts can share it. */
export function loadPathways(records: Record<string, string>): readonly Pathway[] {
  const pathways = Object.entries(records).map(([path, source]): Pathway => {
    const id = path.slice(path.lastIndexOf('/') + 1, -'.yaml'.length);
    const data = parse(source) as Omit<Pathway, 'id'>;
    const { character, sequences } = data;
    const invalid = [
      !isText(data.name) && 'name',
      !Object.hasOwn(archetypes, data.archetype) && 'archetype',
      !Number.isInteger(data.order) && 'order',
      !isText(data.earlyPowers) && 'earlyPowers',
      !/^#[0-9a-f]{6}$/i.test(data.color) && 'color',
      data.startingCards !== undefined && !(Array.isArray(data.startingCards) && data.startingCards.every(isText)) && 'startingCards',
      character && !(isText(character.name) && Number.isFinite(character.face)) && 'character',
      !(Object.keys(sequences ?? {}).join() === '1,2,3,4,5,6,7,8,9' && Object.values(sequences).every(isText)) && 'sequences',
    ].filter(Boolean);
    if (invalid.length) throw new Error(`Invalid ${invalid.join(', ')} in ${path}`);
    return { id, ...data };
  });
  if (new Set(pathways.map(({ order }) => order)).size !== pathways.length) throw new Error('Duplicate pathway order');
  return pathways.sort((a, b) => a.order - b.order);
}
