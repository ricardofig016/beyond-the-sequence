import { parse } from 'yaml';
import punch from './cards/punch.yaml?raw';
import revolver from './cards/revolver.yaml?raw';
import caution from './cards/caution.yaml?raw';
import insight from './cards/insight.yaml?raw';

export type EncounterType = 'combat' | 'social' | 'investigation';

export interface CardDefinition {
  name: string;
  cost: number;
  category: 'general';
  text: Readonly<Record<EncounterType, string | null>>;
}

const cardSources = { punch, revolver, caution, insight };

export type CardId = keyof typeof cardSources;

export function getCardDefinition(id: CardId): CardDefinition {
  return cardDefinitions[id];
}

const cardDefinitions = Object.fromEntries(
  Object.entries(cardSources).map(([id, source]) => [id, parse(source)]),
) as Record<CardId, CardDefinition>;
