// Counting and filtering behind the card lab. Kept free of Vite and Svelte so Node can test it.
import type { CardDefinition, ChallengeType, InvestigationMethod } from '../content/cards.ts';

export const CHALLENGES: readonly ChallengeType[] = ['combat', 'social', 'investigation'];
export const METHODS: readonly InvestigationMethod[] = ['deduction', 'divination', 'infiltration', 'interrogation', 'surveillance'];
export const SEQUENCES = [9, 8, 7, 6, 5, 4, 3, 2, 1] as const;
/** The Sequences in the current content scope (docs/design/pathways/overview.md). */
export const MVP_SEQUENCES: readonly number[] = [9, 8, 7];

export interface CardRecord {
  id: string;
  path: string;
  name: string;
  cost: number;
  origins: readonly { pathway: string; sequence: number }[];
  challenges: readonly ChallengeType[];
  methods: readonly InvestigationMethod[];
  searchText: string;
  todoEffect: boolean;
  placeholderArt: boolean;
}

export function toRecord(id: string, card: CardDefinition, path: string, hasArt: boolean): CardRecord {
  const challenges = CHALLENGES.filter((type) => card[type]);
  const texts = challenges.map((type) => card[type]?.text ?? '');
  return {
    id,
    path,
    name: card.name,
    cost: card.cost,
    origins: card.origin ?? [],
    challenges,
    methods: card.investigation?.methods ?? [],
    searchText: [card.name, id, ...texts].join(' ').toLowerCase(),
    todoEffect: !challenges.length || texts.some((text) => text.trim().toLowerCase() === 'todo'),
    placeholderArt: !hasArt,
  };
}

export const DEFAULT_FILTERS = {
  q: '', archetype: '', pathway: '', seq: '', cost: '', challenge: '', coverage: '', method: '', todo: '',
};
export type Filters = typeof DEFAULT_FILTERS;

export const DEFAULT_COMPARE = { columns: 'overview', metric: 'cards', against: 'archetype', empty: '' };
export type CompareOptions = typeof DEFAULT_COMPARE;

/** Reads each key from the URL, falling back to its default when the value is not one of the allowed ones. */
export function readParams<T extends Record<string, string>>(
  query: URLSearchParams,
  defaults: T,
  allowed: Partial<Record<keyof T, readonly string[]>>,
): T {
  return Object.fromEntries(Object.entries(defaults).map(([key, fallback]) => {
    const value = query.get(key);
    const options = allowed[key];
    return [key, value !== null && (!options || options.includes(value)) ? value : fallback];
  })) as T;
}

/** Filters about the card itself, as opposed to where it comes from. */
export function matchesContent(card: CardRecord, filters: Filters) {
  return card.searchText.includes(filters.q.trim().toLowerCase())
    && (!filters.cost || card.cost === Number(filters.cost))
    && (!filters.challenge || card.challenges.includes(filters.challenge as ChallengeType))
    && (!filters.coverage || card.challenges.length === Number(filters.coverage))
    && (!filters.method || card.methods.includes(filters.method as InvestigationMethod))
    && (filters.todo !== 'effect' || card.todoEffect)
    && (filters.todo !== 'art' || card.placeholderArt);
}

export const sequencesFor = (seq: string): readonly number[] =>
  seq === '' ? SEQUENCES : seq === 'mvp' ? MVP_SEQUENCES : [Number(seq)];

/** True when one of the card's origins is in both the pathways and the Sequences. */
export const hasOrigin = (card: CardRecord, pathways: readonly string[], sequences: readonly number[] = SEQUENCES) =>
  card.origins.some((origin) => pathways.includes(origin.pathway) && sequences.includes(origin.sequence));

export function matchesFilters(card: CardRecord, filters: Filters, pathways: readonly { id: string; archetype: string }[]) {
  if (!matchesContent(card, filters)) return false;
  const { archetype, pathway, seq } = filters;
  if (pathway === 'generic') return !card.origins.length && !archetype && !seq;
  if (!archetype && !pathway && !seq) return true;
  const ids = pathways.filter((p) => (!archetype || p.archetype === archetype) && (!pathway || p.id === pathway)).map((p) => p.id);
  return hasOrigin(card, ids, sequencesFor(seq));
}

export interface Stats {
  count: number;
  avgCost: number | null;
  /** Average number of challenges a card works in. */
  versatility: number | null;
  costs: ReadonlyMap<number, number>;
  challenges: Record<ChallengeType, number>;
  /** Index is the number of challenges, 0 to 3. */
  coverage: readonly number[];
  methods: Record<InvestigationMethod, number>;
  todoEffects: number;
  placeholderArt: number;
}

export const average = (values: readonly (number | null)[]) => {
  const numbers = values.filter((value) => value !== null);
  return numbers.length ? numbers.reduce((sum, value) => sum + value, 0) / numbers.length : null;
};

export function summarize(cards: readonly CardRecord[]): Stats {
  const count = (test: (card: CardRecord) => boolean) => cards.filter(test).length;
  const costs = new Map<number, number>();
  for (const { cost } of cards) costs.set(cost, (costs.get(cost) ?? 0) + 1);
  return {
    count: cards.length,
    avgCost: average(cards.map((card) => card.cost)),
    versatility: average(cards.map((card) => card.challenges.length)),
    costs,
    challenges: Object.fromEntries(CHALLENGES.map((type) => [type, count((card) => card.challenges.includes(type))])) as Stats['challenges'],
    coverage: [0, 1, 2, 3].map((size) => count((card) => card.challenges.length === size)),
    methods: Object.fromEntries(METHODS.map((method) => [method, count((card) => card.methods.includes(method))])) as Stats['methods'],
    todoEffects: count((card) => card.todoEffect),
    placeholderArt: count((card) => card.placeholderArt),
  };
}

export interface Metric {
  key: string;
  label: string;
  /** `size` is the number of cards in the row before content filters. */
  value: (stats: Stats, size: number) => number | null;
  /** `count` is a number of cards, `share` a fraction of the row's cards, `number` an average. */
  kind: 'count' | 'share' | 'number';
}

const share = (part: number, { count }: Stats) => (count ? part / count : null);

export const METRICS = {
  cards: { key: 'cards', label: 'Cards', kind: 'count', value: (s) => s.count },
  matching: { key: 'matching', label: '% of pool matching', kind: 'share', value: (s, size) => (size ? s.count / size : null) },
  avgCost: { key: 'avgCost', label: 'Avg cost', kind: 'number', value: (s) => s.avgCost },
  versatility: { key: 'versatility', label: 'Versatility', kind: 'number', value: (s) => s.versatility },
  combat: { key: 'combat', label: 'Combat', kind: 'share', value: (s) => share(s.challenges.combat, s) },
  social: { key: 'social', label: 'Social', kind: 'share', value: (s) => share(s.challenges.social, s) },
  investigation: { key: 'investigation', label: 'Investigation', kind: 'share', value: (s) => share(s.challenges.investigation, s) },
  combatCards: { key: 'combatCards', label: 'Combat cards', kind: 'count', value: (s) => s.challenges.combat },
  socialCards: { key: 'socialCards', label: 'Social cards', kind: 'count', value: (s) => s.challenges.social },
  investigationCards: { key: 'investigationCards', label: 'Investigation cards', kind: 'count', value: (s) => s.challenges.investigation },
  one: { key: 'one', label: '1 challenge', kind: 'count', value: (s) => s.coverage[1] },
  two: { key: 'two', label: '2 challenges', kind: 'count', value: (s) => s.coverage[2] },
  three: { key: 'three', label: '3 challenges', kind: 'count', value: (s) => s.coverage[3] },
  todoEffects: { key: 'todoEffects', label: 'todo effects', kind: 'count', value: (s) => s.todoEffects },
  placeholderArt: { key: 'placeholderArt', label: 'Placeholder art', kind: 'count', value: (s) => s.placeholderArt },
} satisfies Record<string, Metric>;

/** Shares and averages over fewer cards than this swing too much to be marked. */
export const MIN_SAMPLE = 3;

/** Whether a value is far enough from its baseline to be worth marking: 1 above, -1 below, 0 close. */
export function deviation(value: number | null, baseline: number | null, kind: Metric['kind']): -1 | 0 | 1 {
  if (value === null || baseline === null) return 0;
  const tolerance = kind === 'count' ? Math.max(2, baseline * 0.25) : kind === 'share' ? 0.15 : 0.25;
  const difference = value - baseline;
  return Math.abs(difference) + 1e-9 < tolerance ? 0 : difference > 0 ? 1 : -1;
}

export interface Row {
  key: string;
  label: string;
  /** The filters that list exactly this row's cards. */
  target: Partial<Filters>;
  stats: Stats;
  /** Cards in the row before content filters. A row with none has not been started. */
  size: number;
}

/**
 * One row for a set of pathways and Sequences. `matching` has passed the content filters; `all` has not.
 * A card with several origins in the row counts once.
 */
export function row(
  key: string, label: string, target: Partial<Filters>,
  matching: readonly CardRecord[], all: readonly CardRecord[],
  pathways: readonly string[], sequences: readonly number[],
): Row {
  return {
    key,
    label,
    target,
    stats: summarize(matching.filter((card) => hasOrigin(card, pathways, sequences))),
    size: all.filter((card) => hasOrigin(card, pathways, sequences)).length,
  };
}

/**
 * The average of a metric across the other peer rows that have been started, leaving out the row
 * named by `self`. A started row with nothing matching counts as zero cards.
 */
export function baseline(peers: readonly Row[], metric: Metric, self: string): number | null {
  const others = peers.filter((peer) => peer.size > 0 && peer.key !== self);
  return average(others.map((peer) => metric.value(peer.stats, peer.size)));
}
