<script lang="ts">
  import { METHODS, METRICS, MIN_SAMPLE, SEQUENCES, average, baseline, deviation, row, sequencesFor, summarize } from './cardStats.ts';
  import type { CardRecord, CompareOptions, Filters, Metric, Row } from './cardStats.ts';
  import type { Pathway } from '../content/pathways.ts';

  interface Props {
    /** Cards that pass the content filters. Where they come from is decided by the rows. */
    matching: readonly CardRecord[];
    all: readonly CardRecord[];
    pathways: readonly Pathway[];
    filters: Filters;
    options: CompareOptions;
    onopen: (target: Partial<Filters>) => void;
  }
  let { matching, all, pathways, filters, options = $bindable(), onopen }: Props = $props();

  const capitalize = (word: string) => word[0].toUpperCase() + word.slice(1);
  const costs = $derived([...new Set(all.map((card) => card.cost))].sort((a, b) => a - b));
  const columnSets: Record<string, Metric[]> = $derived({
    overview: [METRICS.cards, METRICS.avgCost, METRICS.versatility, METRICS.combat, METRICS.social, METRICS.investigation],
    cost: [METRICS.cards, METRICS.avgCost, ...costs.map((cost): Metric => ({ key: `cost${cost}`, label: `Cost ${cost}`, kind: 'count', value: (s) => s.costs.get(cost) ?? 0 }))],
    challenges: [METRICS.cards, METRICS.combatCards, METRICS.socialCards, METRICS.investigationCards, METRICS.one, METRICS.two, METRICS.three],
    methods: [METRICS.investigationCards, ...METHODS.map((method): Metric => ({ key: method, label: capitalize(method), kind: 'count', value: (s) => s.methods[method] }))],
    todo: [METRICS.cards, METRICS.todoEffects, METRICS.placeholderArt],
  });
  // With card filters on, raw counts need their pool size to mean anything.
  const narrowed = $derived([filters.q, filters.cost, filters.challenge, filters.coverage, filters.method, filters.todo].some(Boolean));
  const columns = $derived(narrowed ? [METRICS.matching, ...columnSets[options.columns]] : columnSets[options.columns]);
  const matrixMetric: Metric = $derived(options.metric === 'matching' && !narrowed ? METRICS.cards : METRICS[options.metric as keyof typeof METRICS]);

  const sequences = $derived(sequencesFor(filters.seq));
  const sequenceLabel = $derived(!filters.seq ? '' : filters.seq === 'mvp' ? 'Sequences 9–7' : `Sequence ${filters.seq}`);
  const chosen = $derived(pathways.find((pathway) => pathway.id === filters.pathway));
  const roster = $derived(pathways.filter((pathway) => !filters.archetype || pathway.archetype === filters.archetype));

  const pathwayRow = (pathway: Pathway, scope: readonly number[]): Row =>
    row(pathway.id, pathway.name, { pathway: pathway.id, seq: filters.seq }, matching, all, [pathway.id], scope);
  const poolRow = (pathway: Pathway, seq: number, label: string): Row =>
    row(`${pathway.id}-${seq}`, label, { pathway: pathway.id, seq: String(seq) }, matching, all, [pathway.id], [seq]);

  interface Line {
    row: Row;
    /** Rows the values are compared with. Empty for summary lines. */
    peers: Row[];
    kind: 'row' | 'summary';
    current?: boolean;
  }
  interface Table {
    title: string;
    note: string;
    head: string;
    lines: Line[];
  }

  /** A summary of several rows: counts and averages are those of the typical started row. */
  const typical = (label: string, peers: Row[]) => ({ label, peers: peers.filter((peer) => peer.size > 0) });

  // Pathways side by side, grouped by archetype.
  const pathwayTable = $derived.by((): Table => {
    const everyRow = pathways.map((pathway) => pathwayRow(pathway, sequences));
    const groups = [...new Set(roster.map((pathway) => pathway.archetype))].sort();
    const lines: Line[] = [];
    for (const archetype of groups) {
      const members = pathways.filter((pathway) => pathway.archetype === archetype);
      const group = everyRow.filter((entry) => members.some((pathway) => pathway.id === entry.key));
      const peers = options.against === 'all' ? everyRow : group;
      const shown = group.filter((entry) => options.empty || entry.size > 0);
      if (!shown.length) continue;
      lines.push(...shown.map((entry): Line => ({ row: entry, peers, kind: 'row' })));
      const total = row(`total-${archetype}`, `${archetype} average`, { archetype, seq: filters.seq }, matching, all, members.map(({ id }) => id), sequences);
      lines.push({ row: total, peers: typical(total.label, group).peers, kind: 'summary' });
    }
    return {
      title: sequenceLabel ? `${sequenceLabel} across pathways` : 'Pathways',
      note: `Marked against the ${options.against === 'all' ? 'all-pathway' : 'archetype'} average of pathways that have cards${sequenceLabel ? ' there' : ''}.`,
      head: 'Pathway',
      lines,
    };
  });

  // One pathway's pools side by side, each against the same Sequence in peer pathways.
  const sequenceTable = $derived.by((): Table | null => {
    if (!chosen) return null;
    const peers = pathways.filter((pathway) => options.against === 'all' || pathway.archetype === chosen.archetype);
    const scope: readonly number[] = filters.seq ? sequences : SEQUENCES;
    const lines = scope.map((seq): Line => ({
      row: poolRow(chosen, seq, `${seq} · ${chosen.sequences[seq as 1]}`),
      peers: peers.map((pathway) => poolRow(pathway, seq, pathway.name)),
      kind: 'row',
    })).filter((line) => options.empty || line.row.size > 0);
    lines.push({ row: row('total', `${chosen.name} total`, { pathway: chosen.id, seq: filters.seq }, matching, all, [chosen.id], scope), peers: [], kind: 'summary' });
    return {
      title: `${chosen.name} by Sequence`,
      note: `Each pool is marked against the same Sequence in ${options.against === 'all' ? 'all pathways' : `${chosen.archetype} pathways`} that have cards there.`,
      head: 'Pool',
      lines,
    };
  });

  // With both chosen, also place that pool among its peers.
  const peerTable = $derived.by((): Table | null => {
    if (!chosen || !filters.seq || filters.seq === 'mvp') return null;
    const seq = Number(filters.seq);
    const members = pathways.filter((pathway) => options.against === 'all' || pathway.archetype === chosen.archetype);
    const peers = members.map((pathway) => poolRow(pathway, seq, pathway.name));
    return {
      title: `Sequence ${seq} across ${options.against === 'all' ? 'all' : chosen.archetype} pathways`,
      note: 'Each pool is marked against the average of the others that have cards.',
      head: 'Pathway',
      lines: peers
        .map((entry): Line => ({ row: entry, peers, kind: 'row', current: entry.key === `${chosen.id}-${seq}` }))
        .filter((line) => options.empty || line.row.size > 0 || line.current),
    };
  });

  const generic = $derived.by((): Row => {
    const cards = matching.filter((card) => !card.origins.length);
    return { key: 'generic', label: 'Generic cards', target: { pathway: 'generic' }, stats: summarize(cards), size: all.filter((card) => !card.origins.length).length };
  });

  const tables = $derived.by((): Table[] => {
    if (filters.pathway === 'generic') {
      return [{ title: 'Generic cards', note: 'Generic cards have no Sequence, so there is nothing to compare them with.', head: 'Cards', lines: [{ row: generic, peers: [], kind: 'summary' }] }];
    }
    // One pool has no other Sequences to sit beside, so only its peers are listed.
    if (chosen) return [filters.seq && filters.seq !== 'mvp' ? peerTable : sequenceTable].filter((table) => table !== null);
    // Generic cards are a reference line when nothing narrows the pathways.
    const reference: Line[] = !filters.archetype && !filters.seq ? [{ row: generic, peers: [], kind: 'summary' }] : [];
    return [{ ...pathwayTable, lines: [...pathwayTable.lines, ...reference] }];
  });

  // Pathway (or the chosen pathway) by Sequence, for one metric.
  const matrix = $derived.by(() => {
    // A single Sequence is already what the tables above show.
    if (filters.pathway === 'generic' || sequences.length === 1) return null;
    const members = chosen ? pathways.filter((pathway) => options.against === 'all' || pathway.archetype === chosen.archetype) : roster;
    const lines = members.map((pathway) => {
      const peers = pathways.filter((other) => options.against === 'all' || other.archetype === pathway.archetype);
      return {
        pathway,
        total: pathwayRow(pathway, sequences),
        cells: sequences.map((seq) => {
          const pool = poolRow(pathway, seq, pathway.name);
          return { seq, pool, reference: baseline(peers.map((other) => poolRow(other, seq, other.name)), matrixMetric, pool.key) };
        }),
      };
    }).filter((line) => options.empty || line.total.size > 0);
    const ids = members.map(({ id }) => id);
    return {
      lines,
      totals: sequences.map((seq) => row(`all-${seq}`, `Sequence ${seq}`, { seq: String(seq), archetype: filters.archetype }, matching, all, ids, [seq])),
      label: filters.archetype || 'All pathways',
    };
  });

  const format = (value: number | null, metric: Metric) => {
    if (value === null) return '–';
    if (metric.kind === 'share') return `${Math.round(value * 100)}%`;
    return Number.isInteger(value) ? String(value) : value.toFixed(metric.kind === 'count' ? 1 : 2);
  };
  const markFor = (value: number | null, reference: number | null, metric: Metric, { stats, size }: Row) => {
    const sample = metric.key === 'matching' ? size : stats.count;
    return !size || (metric.kind !== 'count' && sample < MIN_SAMPLE) ? 0 : deviation(value, reference, metric.kind);
  };
  function cell(line: Line, metric: Metric) {
    const { stats, size } = line.row;
    // An archetype summary shows the typical member, so it lines up with the rows above it.
    const isAverage = line.kind === 'summary' && line.peers.length > 0;
    const value = isAverage
      ? average(line.peers.map((peer) => metric.value(peer.stats, peer.size)))
      : metric.value(stats, size);
    const reference = line.kind === 'row' && size ? baseline(line.peers, metric, line.row.key) : null;
    return { text: size ? format(value, metric) : '·', mark: markFor(value, reference, metric, line.row), reference };
  }
  const hint = (reference: number | null, metric: Metric) => (reference === null ? undefined : `Average of the others: ${format(reference, metric)}`);
</script>

<div class="options">
  <label>Columns
    <select bind:value={options.columns}>
      <option value="overview">Overview</option>
      <option value="cost">Cost</option>
      <option value="challenges">Challenges</option>
      <option value="methods">Investigation methods</option>
      <option value="todo">To do</option>
    </select>
  </label>
  <label>Compare against
    <select bind:value={options.against}>
      <option value="archetype">Same archetype</option>
      <option value="all">All pathways</option>
    </select>
  </label>
  <label class="check">
    <input type="checkbox" checked={!!options.empty} onchange={(event) => (options.empty = event.currentTarget.checked ? '1' : '')} />
    Show empty rows
  </label>
</div>
<p class="legend"><span class="above">▲ above</span> and <span class="below">▼ below</span> the other peers. Shares and averages need {MIN_SAMPLE}+ cards to be marked. Hover for the figure compared against; click a name to list its cards.</p>

{#each tables as table (table.title)}
  <section>
    <h2>{table.title}</h2>
    <p class="note">{table.note}</p>
    <div class="scroll">
      <table style:--columns={columns.length}>
        <thead><tr><th scope="col" class="who">{table.head}</th>{#each columns as metric (metric.key)}<th scope="col">{metric.label}</th>{/each}</tr></thead>
        <tbody>
          {#each table.lines as line (line.row.key)}
            <tr class={line.kind} class:current={line.current}>
              <th scope="row"><button class="link" onclick={() => onopen(line.row.target)}>{line.row.label}</button></th>
              {#each columns as metric (metric.key)}
                {@const shown = cell(line, metric)}
                <td class:above={shown.mark > 0} class:below={shown.mark < 0} title={hint(shown.reference, metric)}>
                  <span class="value">{shown.text}{#if shown.mark}<span class="mark" aria-label={shown.mark > 0 ? 'above peers' : 'below peers'}>{shown.mark > 0 ? '▲' : '▼'}</span>{/if}</span>
                </td>
              {/each}
            </tr>
          {:else}
            <tr><td colspan={columns.length + 1}>No cards here yet. Tick “Show empty rows” to see the gaps.</td></tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>
{/each}

{#if matrix}
  <section>
    <h2>Across Sequences</h2>
    <div class="options">
      <label>Show
        <select bind:value={options.metric}>
          {#each Object.values(METRICS).filter((metric) => narrowed || metric.key !== 'matching') as metric (metric.key)}<option value={metric.key}>{metric.label}</option>{/each}
        </select>
      </label>
    </div>
    <p class="note">How each pool changes from early to late game. Each cell is marked against the same Sequence in {options.against === 'all' ? 'all pathways' : 'the same archetype'}.</p>
    <div class="scroll">
      <table class="seqs" style:--columns={sequences.length}>
        <thead><tr><th scope="col" class="who">Pathway</th>{#each sequences as seq}<th scope="col">Seq {seq}</th>{/each}</tr></thead>
        <tbody>
          {#each matrix.lines as line (line.pathway.id)}
            <tr class:current={line.pathway.id === filters.pathway}>
              <th scope="row"><button class="link" onclick={() => onopen(line.total.target)}>{line.pathway.name}</button></th>
              {#each line.cells as { seq, pool, reference } (seq)}
                {@const value = matrixMetric.value(pool.stats, pool.size)}
                {@const mark = markFor(value, reference, matrixMetric, pool)}
                <td class:above={mark > 0} class:below={mark < 0} title={[line.pathway.sequences[seq as 1], hint(reference, matrixMetric)].filter(Boolean).join(' · ')}>
                  {#if pool.size}
                    <button class="link" aria-label="{line.pathway.name} Sequence {seq}: {format(value, matrixMetric)}" onclick={() => onopen(pool.target)}><span class="value">{format(value, matrixMetric)}{#if mark}<span class="mark">{mark > 0 ? '▲' : '▼'}</span>{/if}</span></button>
                  {:else}·{/if}
                </td>
              {/each}
            </tr>
          {:else}
            <tr><td colspan={sequences.length + 1}>No pathway cards here yet.</td></tr>
          {/each}
          {#if !chosen && matrix.lines.length}
            <tr class="summary">
              <th scope="row">{matrix.label}, together</th>
              {#each matrix.totals as total (total.key)}<td>{total.size ? format(matrixMetric.value(total.stats, total.size), matrixMetric) : '·'}</td>{/each}
            </tr>
          {/if}
        </tbody>
      </table>
    </div>
  </section>
{/if}

<style>
  h2 { margin: 0; font-size: 1.1rem; }
  section { margin-top: 1.75rem; }
  .note, .legend { margin: .35rem 0 .5rem; color: var(--muted); font-size: .85rem; line-height: 1.35; }
  .legend { margin-top: .75rem; }
  .options { display: grid; grid-template-columns: repeat(auto-fill, var(--col)); align-items: end; gap: .75rem; }
  section .options { margin-top: .5rem; }
  label { display: grid; gap: .25rem; min-width: 0; color: var(--muted); font-size: .85rem; line-height: 1.2; }
  .check { display: flex; align-items: center; gap: .4rem; height: 2.25rem; }
  select { width: 100%; height: 2.25rem; padding: 0 .5rem; font: inherit; font-size: .9rem; color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: 3px; }
  .scroll { overflow-x: auto; }
  /* Equal columns, so stacked tables line up and nothing shifts as values change. */
  /* Each value column keeps room for its header; a narrow window scrolls instead of overlapping. */
  table { width: 100%; min-width: calc(10rem + var(--columns) * 5.75rem); table-layout: fixed; border-collapse: collapse; font-size: .9rem; font-variant-numeric: lining-nums tabular-nums; }
  th, td { height: 2rem; padding: .25rem; border-bottom: 1px solid var(--line); text-align: center; font-weight: 400; line-height: 1.25; }
  th:first-child { text-align: left; padding-left: .5rem; }
  .who { width: 10rem; }
  table.seqs { min-width: calc(10rem + var(--columns) * 3.5rem); }
  thead th { color: var(--muted); vertical-align: bottom; font-size: .82rem; }
  .summary { background: var(--panel); color: var(--muted); }
  .current { background: var(--panel-raised); box-shadow: inset 3px 0 var(--gold-bright); }
  .above { color: var(--gold-bright); }
  .below { color: var(--stability); }
  .value { position: relative; }
  .mark { position: absolute; left: calc(100% + .2rem); top: 50%; translate: 0 -50%; font-size: .65rem; }
  .link { padding: 0; font: inherit; color: inherit; background: none; border: 0; text-align: inherit; }
  .link:active { scale: 1 !important; }
  .link:hover { text-decoration: underline; }
</style>
