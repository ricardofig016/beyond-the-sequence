<script lang="ts">
  import Card from '../ui/Card.svelte';
  import ChallengeLens from '../ui/ChallengeLens.svelte';
  import type { ChallengeType } from '../content/cards.ts';
  import { fitCheck } from '../ui/fit.ts';
  import { hasCardArt } from '../ui/CardArt.svelte';
  import { cardIds, getCardDefinition, getCardPath } from '../content/cards.ts';
  import { archetypes } from '../content/pathways.ts';
  import { runRules } from '../content/run.ts';
  import { pathways } from '../ui/pathwayCatalog';
  import CardCompare from './CardCompare.svelte';
  import CardStats from './CardStats.svelte';
  import {
    CHALLENGES, DEFAULT_COMPARE, DEFAULT_FILTERS, METHODS, METRICS, SEQUENCES,
    hasOrigin, matchesContent, matchesFilters, readParams, sequencesFor, toRecord,
  } from './cardStats.ts';
  import type { CardRecord, Filters } from './cardStats.ts';

  const cards = cardIds.map((id) => toRecord(id, getCardDefinition(id), getCardPath(id), hasCardArt(id)));
  const overflowing = $state<Record<string, boolean>>({});
  let lens = $state.raw<{ challenge: ChallengeType }>({ challenge: 'combat' });
  function read(challenge: ChallengeType) {
    lens = { challenge };
  }
  const byId = new Map(pathways.map((pathway) => [pathway.id, pathway]));
  const rank = new Map(pathways.map((pathway, index) => [pathway.id, index]));
  const capitalize = (word: string) => word[0].toUpperCase() + word.slice(1);
  const startingCopies = (id: string) => runRules.startingDeck.filter((cardId) => cardId === id).length;
  const poolNames = (card: CardRecord) =>
    card.origins.map(({ pathway, sequence }) => `${byId.get(pathway)?.name ?? pathway} ${sequence}`).join(', ') || 'Generic';

  // Everything on screen lives in the URL, so it survives the reload that follows a card edit.
  const DEFAULT_VIEW = { view: 'cards', layout: 'gallery', sort: 'name' };
  const query = new URLSearchParams(location.search);
  const filters = $state(readParams(query, DEFAULT_FILTERS, {
    archetype: ['', ...Object.keys(archetypes)],
    pathway: ['', 'generic', ...byId.keys()],
    seq: ['', 'mvp', ...SEQUENCES.map(String)],
    challenge: ['', ...CHALLENGES],
    coverage: ['', '1', '2', '3'],
    method: ['', ...METHODS],
    todo: ['', 'effect', 'art'],
  }));
  const view = $state(readParams(query, DEFAULT_VIEW, {
    view: ['cards', 'compare'], layout: ['gallery', 'table'], sort: ['name', 'cost', 'pool', 'versatility', 'id'],
  }));
  let compare = $state(readParams(query, DEFAULT_COMPARE, {
    columns: ['overview', 'cost', 'challenges', 'methods', 'todo'], metric: Object.keys(METRICS), against: ['archetype', 'all'], empty: ['', '1'],
  }));
  // A hand-edited URL can name a combination the controls cannot produce.
  if (!/^\d*$/.test(filters.cost)) filters.cost = '';
  normalize();

  // A filtered cost stays listed even after the last card with it is edited away.
  const costs = $derived([...new Set([...cards.map((card) => card.cost), ...(filters.cost ? [Number(filters.cost)] : [])])].sort((a, b) => a - b));

  $effect(() => {
    const defaults: Record<string, string> = { ...DEFAULT_FILTERS, ...DEFAULT_VIEW, ...DEFAULT_COMPARE };
    const next = new URLSearchParams(Object.entries({ ...filters, ...view, ...compare }).filter(([key, value]) => value !== defaults[key]));
    history.replaceState(null, '', next.size ? `?${next}` : location.pathname);
  });

  function normalize() {
    if (filters.pathway === 'generic') Object.assign(filters, { archetype: '', seq: '' });
    const pathway = byId.get(filters.pathway);
    if (pathway && filters.archetype && pathway.archetype !== filters.archetype) filters.archetype = '';
  }

  function filterBy(change: Partial<Filters>) {
    Object.assign(filters, change);
    normalize();
  }

  /** Lists the cards behind a comparison row, keeping the card filters. Back returns to the comparison. */
  function open(target: Partial<Filters>) {
    history.pushState(null, '', location.href);
    filterBy({ archetype: '', pathway: '', seq: '', ...target });
    view.view = 'cards';
  }

  const chosen = $derived(byId.get(filters.pathway));
  const roster = $derived(pathways.filter((pathway) => !filters.archetype || pathway.archetype === filters.archetype));
  const filtered = $derived(Object.values(filters).some((value) => value !== ''));
  const matching = $derived(cards.filter((card) => matchesContent(card, filters)));
  const poolKey = (card: CardRecord) =>
    Math.min(...card.origins.map(({ pathway, sequence }) => (rank.get(pathway) ?? 0) * 10 + 9 - sequence), card.origins.length ? Infinity : -1);
  const sorters: Record<string, (a: CardRecord, b: CardRecord) => number> = {
    name: () => 0,
    cost: (a, b) => a.cost - b.cost,
    pool: (a, b) => poolKey(a) - poolKey(b),
    versatility: (a, b) => b.challenges.length - a.challenges.length,
    id: (a, b) => a.id.localeCompare(b.id),
  };
  const selected = $derived(cards
    .filter((card) => matchesFilters(card, filters, pathways))
    .sort((a, b) => sorters[view.sort](a, b) || a.name.localeCompare(b.name)));

  const pathwayCount = (id: string) => cards.filter((card) => hasOrigin(card, [id])).length;
  const sequenceCount = (sequence: number) => cards.filter((card) => hasOrigin(card, (chosen ? [chosen] : roster).map(({ id }) => id), [sequence])).length;
</script>

<svelte:window onpopstate={() => location.reload()} />

<div class="lab">
<header>
  <h1>Cards</h1>
  <div class="toggle" role="group" aria-label="View">
    <button aria-pressed={view.view === 'cards'} onclick={() => (view.view = 'cards')}>Cards</button>
    <button aria-pressed={view.view === 'compare'} onclick={() => (view.view = 'compare')}>Compare</button>
  </div>
</header>

<form role="search" onsubmit={(event) => event.preventDefault()}>
  <label class="search">Search name, ID or effect <input type="search" bind:value={filters.q} /></label>
  <label>Archetype
    <select value={filters.archetype} onchange={(event) => filterBy({ archetype: event.currentTarget.value, pathway: '' })}>
      <option value="">All</option>
      {#each Object.keys(archetypes) as archetype}<option value={archetype}>{archetype}</option>{/each}
    </select>
  </label>
  <label>Pathway
    <select value={filters.pathway} onchange={(event) => filterBy({ pathway: event.currentTarget.value })}>
      <option value="">All</option>
      <option value="generic">Generic cards ({cards.filter((card) => !card.origins.length).length})</option>
      {#each roster as { id, name } (id)}<option value={id}>{name} ({pathwayCount(id)})</option>{/each}
    </select>
  </label>
  <label>Sequence
    <select value={filters.seq} disabled={filters.pathway === 'generic'} onchange={(event) => filterBy({ seq: event.currentTarget.value })}>
      <option value="">All</option>
      <option value="mvp">9–7 (MVP)</option>
      {#each SEQUENCES as sequence}
        <option value={String(sequence)}>{sequence}{chosen ? ` · ${chosen.sequences[sequence]}` : ''} ({sequenceCount(sequence)})</option>
      {/each}
    </select>
  </label>
  <label>Challenge
    <select bind:value={filters.challenge}>
      <option value="">Any</option>
      {#each CHALLENGES as type}<option value={type}>{capitalize(type)}</option>{/each}
    </select>
  </label>
  <label>Cost
    <select bind:value={filters.cost}>
      <option value="">Any</option>
      {#each costs as cost}<option value={String(cost)}>{cost}</option>{/each}
    </select>
  </label>
  <label>Works in
    <select bind:value={filters.coverage}>
      <option value="">Any number</option>
      {#each ['1', '2', '3'] as size}<option value={size}>{size} challenge{size === '1' ? '' : 's'}</option>{/each}
    </select>
  </label>
  <label>Method
    <select bind:value={filters.method}>
      <option value="">Any</option>
      {#each METHODS as method}<option value={method}>{capitalize(method)}</option>{/each}
    </select>
  </label>
  <label>To do
    <select bind:value={filters.todo}>
      <option value="">Any</option>
      <option value="effect">todo effects</option>
      <option value="art">Placeholder art</option>
    </select>
  </label>
  <button type="button" class="clear" disabled={!filtered} onclick={() => filterBy(DEFAULT_FILTERS)}>Clear filters</button>
</form>

<div class="layout">
  <div class="main">
    {#if view.view === 'compare'}
      <CardCompare {matching} all={cards} {pathways} {filters} bind:options={compare} onopen={open} />
    {:else}
      <div class="bar">
        <label>Sort by
          <select bind:value={view.sort}>
            <option value="name">Name</option>
            <option value="cost">Cost</option>
            <option value="pool">Pathway and Sequence</option>
            <option value="versatility">Versatility</option>
            <option value="id">ID</option>
          </select>
        </label>
        <label>Show as
          <select bind:value={view.layout}>
            <option value="gallery">Cards</option>
            <option value="table">Table</option>
          </select>
        </label>
      </div>

      {#if view.layout === 'gallery' && selected.length}
        <div class="lens"><ChallengeLens value={lens.challenge} onread={read} /></div>
      {/if}

      {#if !selected.length}
        <p>No cards match these filters.</p>
      {:else if view.layout === 'table'}
        <div class="scroll">
          <table>
            <thead><tr><th class="who">Card and file</th><th class="num narrow">Cost</th><th class="pools">Pools</th><th class="kinds">Challenges</th><th>Methods</th><th class="flags">To do</th><th class="num deck">In deck</th></tr></thead>
            <tbody>
              {#each selected as card (card.id)}
                <tr>
                  <th scope="row">{card.name}<code title={card.path}>{card.path.slice('src/content/cards/'.length)}</code></th>
                  <td class="num">{card.cost}</td>
                  <td>{poolNames(card)}</td>
                  <td>{card.challenges.map(capitalize).join(', ') || '–'}</td>
                  <td>{card.methods.map(capitalize).join(', ') || '–'}</td>
                  <td class="short" class:flag={card.todoEffect || card.placeholderArt}>{[card.todoEffect && 'effect', card.placeholderArt && 'art'].filter(Boolean).join(', ') || '–'}</td>
                  <td class="num">{startingCopies(card.id) || '–'}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {:else}
        <ul>
          {#each selected as card (card.id)}
            <li>
              <div class="face" {@attach fitCheck((over) => (overflowing[card.id] = over))}><Card cardId={card.id} run={chosen} {lens} /></div>
              {#if overflowing[card.id]}<p class="flag">Text does not fit</p>{/if}
              <div class="caption">
                <p>{poolNames(card)}</p>
                <p class="meta"><code>{card.id}</code></p>
                {#if startingCopies(card.id)}<p class="meta">{startingCopies(card.id)} in starting deck</p>{/if}
                {#if card.placeholderArt}<p class="meta flag">Placeholder art</p>{/if}
              </div>
            </li>
          {/each}
        </ul>
      {/if}
    {/if}
  </div>
  <div class="side"><CardStats {selected} all={cards} {pathways} {filters} onfilter={filterBy} /></div>
</div>
</div>

<style>
  .lab { container-type: inline-size; }
  header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: 1.25rem; }
  h1 { margin: 0; font-size: 2rem; line-height: 2.25rem; }
  button, input, select { height: 2.25rem; font: inherit; font-size: .9rem; color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: 3px; }
  button:active { scale: 1 !important; }
  .toggle { display: grid; grid-template-columns: 1fr 1fr; width: 16rem; }
  .toggle button { border-radius: 0; }
  .toggle button:first-child { border-radius: 3px 0 0 3px; }
  .toggle button:last-child { border-radius: 0 3px 3px 0; border-left: 0; }
  .toggle [aria-pressed='true'] { background: var(--gold); border-color: var(--gold); color: var(--bg); }

  /* Fixed tracks: a longer option or an enabled button never moves its neighbours. */
  form { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: .75rem; }
  label { display: grid; gap: .25rem; min-width: 0; color: var(--muted); font-size: .85rem; line-height: 1.2; }
  input, select { width: 100%; min-width: 0; padding: 0 .5rem; }
  .search { grid-column: span 3; }
  .clear { align-self: end; }
  .clear:disabled { color: var(--muted); opacity: .45; }

  .layout { display: grid; --col: calc((100cqw - 3.75rem) / 6); grid-template-columns: minmax(0, 1fr) 20rem; gap: .75rem; align-items: start; margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--line); }
  .main { min-width: 0; }
  .side { position: sticky; top: .75rem; max-height: calc(100vh - 1.5rem); overflow-y: auto; scrollbar-width: thin; border: 1px solid var(--line); background: var(--panel); }
  .bar { display: grid; grid-template-columns: repeat(2, var(--col)); gap: .75rem; }

  .lens { display: flex; justify-content: center; margin-top: 1rem; }
  .scroll { overflow-x: auto; margin-top: 1rem; }
  table { width: 100%; min-width: 48rem; table-layout: fixed; border-collapse: collapse; font-size: .9rem; }
  th, td { padding: .4rem .5rem; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; font-weight: 400; }
  thead th { color: var(--muted); vertical-align: bottom; }
  .who { width: 11rem; }
  .narrow { width: 3rem; }
  .deck { width: 4.25rem; }
  .pools { width: 6.75rem; }
  .kinds { width: 8.25rem; }
  .flags { width: 6.5rem; }
  .num, thead th { white-space: nowrap; }
  th code { display: block; color: var(--muted); font-size: .72rem; overflow-wrap: anywhere; }
  .num { text-align: center; }

  ul { display: grid; grid-template-columns: repeat(auto-fill, 180px); justify-content: space-between; column-gap: .75rem; row-gap: .5rem; margin: 1.5rem 0 0; padding: 0; list-style: none; }
  /* Subgrid gives every card in a line the same height, so the captions line up. */
  li { display: grid; grid-template-rows: subgrid; grid-row: span 2; row-gap: .5rem; margin-bottom: 1rem; }
  .face { margin-bottom: .5rem; }
  .caption { text-align: center; }
  p { margin: 0; line-height: 1.35; }
  .meta { color: var(--muted); font-size: .85rem; }
  .flag { color: var(--stability); }

  /* Narrower windows keep the sidebar beside the cards, slimmer, down to a half screen. */
  @media (max-width: 68rem) {
    .layout { grid-template-columns: minmax(0, 1fr) 20rem; --col: calc((100cqw - 20rem - 1.5rem) / 2); }
    form { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  @media (max-width: 50rem) {
    .layout { grid-template-columns: minmax(0, 1fr); --col: calc((100cqw - 1.5rem) / 3); }
    .side { order: -1; position: static; max-height: 16rem; }
  }
  @media (max-width: 34rem) {
    form { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .search { grid-column: span 2; }
    .toggle { width: 100%; }
    .layout { --col: calc((100cqw - .75rem) / 2); }
    ul { justify-content: space-around; }
  }
</style>
