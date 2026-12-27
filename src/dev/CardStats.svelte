<script lang="ts">
  import { CHALLENGES, METHODS, MVP_SEQUENCES, SEQUENCES, hasOrigin, summarize } from './cardStats.ts';
  import type { Pathway } from '../content/pathways.ts';
  import type { CardRecord, Filters } from './cardStats.ts';

  interface Props {
    selected: readonly CardRecord[];
    all: readonly CardRecord[];
    pathways: readonly Pathway[];
    filters: Filters;
    onfilter: (change: Partial<Filters>) => void;
  }
  let { selected, all, pathways, filters, onfilter }: Props = $props();

  const now = $derived(summarize(selected));
  const full = $derived(summarize(all));
  const costs = $derived([...full.costs.keys()].sort((a, b) => a - b));
  const generic = (cards: readonly CardRecord[]) => cards.filter((card) => !card.origins.length).length;

  const capitalize = (word: string) => word[0].toUpperCase() + word.slice(1);
  const fraction = (part: number, whole: number) => (whole ? part / whole : 0);
  const percent = (part: number, whole: number) => `${Math.round(fraction(part, whole) * 100)}%`;
  const decimal = (value: number | null) => (value === null ? '–' : value.toFixed(2));
  const delta = (value: number | null, reference: number | null) => {
    if (value === null || reference === null) return '';
    const difference = value - reference;
    return Math.abs(difference) < 0.005 ? '±0' : `${difference > 0 ? '+' : ''}${difference.toFixed(2)}`;
  };

  const archetypes = $derived([...new Set(pathways.map((pathway) => pathway.archetype))].sort());
  const inSequence = (cards: readonly CardRecord[], sequence: number) =>
    cards.filter((card) => hasOrigin(card, pathways
      .filter((pathway) => (!filters.archetype || pathway.archetype === filters.archetype) && (!filters.pathway || pathway.id === filters.pathway))
      .map(({ id }) => id), [sequence])).length;
  const inArchetype = (cards: readonly CardRecord[], archetype: string) =>
    cards.filter((card) => hasOrigin(card, pathways.filter((pathway) => pathway.archetype === archetype).map(({ id }) => id))).length;

  const breakdowns = $derived([
    {
      title: 'Cost curve',
      rows: costs.map((cost) => ({ label: `Cost ${cost}`, count: now.costs.get(cost) ?? 0, full: full.costs.get(cost) ?? 0, filter: { cost: String(cost) } })),
    },
    {
      title: 'Challenges',
      rows: CHALLENGES.map((type) => ({ label: capitalize(type), count: now.challenges[type], full: full.challenges[type], filter: { challenge: type } })),
    },
    {
      title: 'Versatility',
      rows: [1, 2, 3].map((size) => ({ label: `${size} challenge${size > 1 ? 's' : ''}`, count: now.coverage[size], full: full.coverage[size], filter: { coverage: String(size) } })),
    },
    {
      title: 'Investigation methods',
      rows: METHODS.map((method) => ({ label: capitalize(method), count: now.methods[method], full: full.methods[method], filter: { method } })),
    },
    {
      title: 'Sequences',
      rows: [
        { label: 'Generic', count: generic(selected), full: generic(all), filter: { pathway: 'generic' } },
        ...SEQUENCES.filter((seq) => MVP_SEQUENCES.includes(seq) || inSequence(all, seq))
          .map((seq) => ({ label: `Sequence ${seq}`, count: inSequence(selected, seq), full: inSequence(all, seq), filter: { seq: String(seq) } })),
      ],
    },
    {
      title: 'Archetypes',
      // A chosen pathway already fixes the archetype.
      rows: (filters.pathway ? [] : archetypes).map((archetype) => ({ label: archetype, count: inArchetype(selected, archetype), full: inArchetype(all, archetype), filter: { archetype } })),
    },
  ]);
</script>

<aside aria-label="Statistics for the selected cards">
  <h2>Selection</h2>
  <p class="total" aria-live="polite"><strong>{now.count}</strong> of {full.count} cards <span>({percent(now.count, full.count)})</span></p>

  <table>
    <thead><tr><th></th><th scope="col">Selected</th><th scope="col">All</th><th scope="col">Diff</th></tr></thead>
    <tbody>
      <tr><th scope="row">Avg cost</th><td>{decimal(now.avgCost)}</td><td>{decimal(full.avgCost)}</td><td>{delta(now.avgCost, full.avgCost)}</td></tr>
      <tr><th scope="row" title="Average number of challenges a card works in">Versatility</th><td>{decimal(now.versatility)}</td><td>{decimal(full.versatility)}</td><td>{delta(now.versatility, full.versatility)}</td></tr>
    </tbody>
  </table>

  <p class="legend">Count, % of selection, % of all (tick). Click to filter.</p>
  {#each breakdowns.filter(({ rows }) => rows.length) as { title, rows } (title)}
    <h3>{title}</h3>
    {#each rows as entry (entry.label)}
      <button class="bar" disabled={!entry.count} onclick={() => onfilter(entry.filter)}>
        <span class="name">{entry.label}</span>
        <span class="track">
          <span class="fill" style:width={percent(entry.count, now.count)}></span>
          <span class="tick" style:left={percent(entry.full, full.count)}></span>
        </span>
        <span class="num">{entry.count}</span><span class="num">{percent(entry.count, now.count)}</span><small class="num">{percent(entry.full, full.count)}</small>
      </button>
    {/each}
  {/each}

  <h3>To do</h3>
  <button class="todo" disabled={!now.todoEffects} onclick={() => onfilter({ todo: 'effect' })}>
    <span>todo effects</span><span>{now.todoEffects} <small>of {full.todoEffects}</small></span>
  </button>
  <button class="todo" disabled={!now.placeholderArt} onclick={() => onfilter({ todo: 'art' })}>
    <span>Placeholder art</span><span>{now.placeholderArt} <small>of {full.placeholderArt}</small></span>
  </button>
</aside>

<style>
  aside { padding: .75rem 1rem; font-size: .88rem; line-height: 1.25; font-variant-numeric: lining-nums tabular-nums; }
  h2 { margin: 0; font-size: 1.05rem; }
  h3 { margin: .6rem 0 .15rem; font-size: .85rem; color: var(--gold-bright); }
  p { margin: .15rem 0 .35rem; }
  .total strong { font-size: 1.6rem; color: var(--gold-bright); }
  small { font-size: inherit; }
  .total span, .legend, small { color: var(--muted); }
  .legend { margin: .4rem 0 0; font-size: .78rem; }
  table { width: 100%; table-layout: fixed; border-collapse: collapse; }
  th, td { padding: .1rem 0; border-bottom: 1px solid var(--line); text-align: right; font-weight: 400; }
  th:first-child { width: 40%; text-align: left; }
  thead th { color: var(--muted); font-size: .78rem; }
  button { display: grid; width: 100%; height: 1.35rem; align-items: center; column-gap: .4rem; padding: 0; font: inherit; color: inherit; background: none; border: 0; text-align: left; white-space: nowrap; }
  button:active { scale: 1 !important; }
  button:hover:enabled { background: var(--panel-raised); }
  button:disabled { color: var(--muted); cursor: default; }
  .bar { grid-template-columns: 6.4rem minmax(2.5rem, 1fr) 1.5rem 2.5rem 2.5rem; column-gap: .3rem; }
  .track { position: relative; height: .5rem; background: var(--bg); border: 1px solid var(--line); }
  .fill { display: block; height: 100%; background: var(--gold); }
  .tick { position: absolute; top: -.2rem; bottom: -.2rem; width: 2px; margin-left: -1px; background: var(--ink); }
  .num { text-align: right; }
  .todo { grid-template-columns: 1fr auto; }
</style>
