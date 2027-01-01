import type { Pathway } from '../content/pathways.ts';
import type { PathwayRef } from './card/model.ts';

export function symbol(id: string, style: 'color' | 'line') {
  return new URL(`../art/pathways/${id}/symbols/${style}.webp`, import.meta.url).href;
}

export function character(id: string) {
  return new URL(`../art/pathways/${id}/character.webp`, import.meta.url).href;
}

export function pathwayRef(pathway: Pathway, sequence: keyof Pathway['sequences']): PathwayRef {
  return {
    id: pathway.id, name: pathway.name, color: pathway.color, sequence, sequenceName: pathway.sequences[sequence],
    symbol: { color: symbol(pathway.id, 'color'), line: symbol(pathway.id, 'line') },
  };
}
