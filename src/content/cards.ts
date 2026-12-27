import { parse } from 'yaml';

export type ChallengeType = 'combat' | 'social' | 'investigation';

export type InvestigationMethod = 'deduction' | 'divination' | 'infiltration' | 'interrogation' | 'surveillance';

interface CardOrigin {
  pathway: string;
  sequence: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
}

export interface CardDefinition {
  name: string;
  cost: number;
  /** Pathway cards only. Generic cards omit it. */
  origin?: readonly CardOrigin[];
  combat?: { text: string };
  social?: { text: string };
  investigation?: { methods?: readonly InvestigationMethod[]; text?: string };
}

export type CardId = string;

const cardSources = import.meta.glob<string>('./cards/**/*.yaml', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const cardDefinitions = new Map<CardId, CardDefinition>();
const cardPaths = new Map<CardId, string>();

for (const [path, source] of Object.entries(cardSources)) {
  const id = path.slice(path.lastIndexOf('/') + 1, -'.yaml'.length);
  if (cardDefinitions.has(id)) {
    throw new Error(`Duplicate card ID "${id}" in ${path}`);
  }
  cardDefinitions.set(id, parse(source) as CardDefinition);
  cardPaths.set(id, `src/content/${path.slice('./'.length)}`);
}

export const cardIds: readonly CardId[] = [...cardDefinitions.keys()];

/** The card's file, relative to the repository root. */
export function getCardPath(id: CardId): string {
  return cardPaths.get(id) ?? '';
}

export function getCardDefinition(id: CardId): CardDefinition {
  const definition = cardDefinitions.get(id);
  if (!definition) {
    throw new Error(`Unknown card ID "${id}"`);
  }
  return definition;
}
