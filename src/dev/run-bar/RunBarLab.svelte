<script lang="ts">
  import type { Component } from 'svelte';
  import { MAX_CONVERGENCE } from '../../engine/convergence.ts';
  import type { SequenceNumber } from '../../engine/convergence.ts';
  import { MAX_HEALTH, startingResources } from '../../engine/route.ts';
  import { STARTING_DECK } from '../../engine/deck.ts';
  import { itemCatalog } from '../../ui/itemCatalog.ts';
  import { pathways } from '../../ui/pathwayCatalog.ts';
  import { symbol } from '../../ui/theme.ts';
  import Stage from './Stage.svelte';
  import './material.ts';
  import { stabilityColours } from './colours.ts';
  import { convergences, decks, items as frames, parts, pick, picks, settings, stabilityIcons, vitals, type Slot } from './picks.svelte.ts';
  import type { HudItem, HudModel, HudProps } from './model.ts';

  interface Module { default: Component<HudProps>; meta: { title: string } }
  // The user's ranking, best first; the game's own header stays last.
  const order = ['pennant-3', 'pennant-2', 'spine-2', 'gilded-rail-2', 'pennant', 'spine', 'gilded-rail', 'corners', 'crown', 'current'];
  const modules = import.meta.glob<Module>('./designs/*.svelte', { eager: true });
  const designs = Object.entries(modules)
    .map(([path, module]) => ({ id: path.slice('./designs/'.length, -'.svelte'.length), ...module }))
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

  // Which items are consumables is not in the item data yet, so the lab decides.
  const consumableIds = ['slumber_charm', 'aziks_copper_whistle'];
  // Art that fills its whole rectangle instead of being a cut-out object.
  const paintingIds = ['angel_of_concealment', 'sefirah_castle', 'spirit_mediums_mirror'];
  const withArt = itemCatalog.items.filter((item) => item.image && !item.canon?.potion);
  const itemPool = [
    ...withArt.filter(({ id }) => id === 'creeping_hunger'),
    ...withArt.filter(({ id }) => id !== 'creeping_hunger' && !consumableIds.includes(id)),
  ];
  const consumablePool = consumableIds.map((id) => withArt.find((item) => item.id === id)!);
  const take = (pool: typeof withArt, count: number): HudItem[] =>
    Array.from({ length: count }, (_, i) => {
      const item = pool[i % pool.length];
      return { id: `${item.id}-${i}`, name: item.name, image: item.image!, painting: paintingIds.includes(item.id) };
    });

  let selected = $state(sessionStorage.getItem('run-bar') ?? 'all');
  $effect(() => sessionStorage.setItem('run-bar', selected));
  let pathwayId = $state('visionary');
  let sequence = $state<SequenceNumber>(9);
  let values = $state({
    convergence: 0, hp: 72, stability: startingResources.stability, money: startingResources.money,
    floor: 3, deck: STARTING_DECK.length + 1, items: 4, consumables: 2,
  });
  const sliders = [
    ['hp', 'Health', MAX_HEALTH], ['stability', 'Stability', 100], ['money', 'Money', 999], ['convergence', 'Convergence', MAX_CONVERGENCE],
    ['floor', 'Floor', 50], ['deck', 'Cards', 60], ['items', 'Items', 30], ['consumables', 'Consumables', 12],
  ] as const;

  const hud = $derived.by((): HudModel => {
    const pathway = pathways.find(({ id }) => id === pathwayId)!;
    return {
      ...values,
      pathway: {
        id: pathway.id, name: pathway.name, color: pathway.color, sequence, sequenceName: pathway.sequences[sequence],
        symbol: { color: symbol(pathway.id, 'color'), line: symbol(pathway.id, 'line') },
      },
      maxHp: MAX_HEALTH,
      maxStability: 100,
      stabilityColour: parts.stabilityColour,
      items: take(itemPool, values.items),
      consumables: take(consumablePool, values.consumables).map((item, i) => ({ ...item, uses: { left: 3 - (i % 3), max: 3 } })),
    };
  });

  const tabs = ['Bars', 'Items', 'Health and Stability', 'Convergence', 'Deck', 'Settings'] as const;
  let tab = $state<(typeof tabs)[number]>((sessionStorage.getItem('run-bar-tab') as (typeof tabs)[number] | null) ?? 'Bars');
  $effect(() => sessionStorage.setItem('run-bar-tab', tab));
  const slots: [Slot, string, { id: string; title: string }[]][] = [
    ['item', 'Item frame', frames], ['vitals', 'Health and Stability', vitals], ['stabilityIcon', 'Stability icon', stabilityIcons], ['stabilityColour', 'Stability colour', stabilityColours],
    ['convergence', 'Convergence', convergences], ['deck', 'Deck button', decks], ['settings', 'Settings button', settings],
  ];
  const note = (message: string) => () => (opened = message);

  const shown = $derived(designs.filter(({ id }) => selected === 'all' || id === selected));
  let opened = $state('');
</script>

<div class="bar">
  <div class="picks tabs">
    {#each tabs as name (name)}<button aria-pressed={tab === name} onclick={() => (tab = name)}>{name}</button>{/each}
  </div>
  {#if tab === 'Bars'}
  <div class="controls">
    {#each slots as [slot, label, list] (slot)}
      <label>{label} <select value={picks[slot]} onchange={(event) => pick(slot, event.currentTarget.value)}>{#each list as entry (entry.id)}<option value={entry.id}>{entry.title}</option>{/each}</select></label>
    {/each}
  </div>
  <div class="picks designs">
    <button aria-pressed={selected === 'all'} onclick={() => (selected = 'all')}>All designs</button>
    {#each designs as design (design.id)}
      <button aria-pressed={selected === design.id} onclick={() => (selected = design.id)}>{design.meta.title}</button>
    {/each}
  </div>
  {/if}
  {#if tab === 'Bars'}
  <div class="controls">
    <label>Pathway <select bind:value={pathwayId}>{#each pathways as pathway (pathway.id)}<option value={pathway.id}>{pathway.name}</option>{/each}</select></label>
    <label>Sequence <select bind:value={sequence}>{#each [9, 8, 7, 6, 5, 4, 3, 2, 1] as number (number)}<option value={number}>{number}</option>{/each}</select></label>
    {#each sliders as [key, label, max] (key)}
      <label>{label} <input type="range" min="0" {max} bind:value={values[key]} /> <output>{values[key]}</output></label>
    {/each}
  </div>
  {/if}
</div>

{#if tab !== 'Bars'}
<div class="controls values">
  <label>Pathway <select bind:value={pathwayId}>{#each pathways as pathway (pathway.id)}<option value={pathway.id}>{pathway.name}</option>{/each}</select></label>
  {#each sliders as [key, label, max] (key)}
    <label>{label} <input type="range" min="0" {max} bind:value={values[key]} /> <output>{values[key]}</output></label>
  {/each}
</div>
{/if}

<output class="opened" aria-live="polite">{opened}</output>

{#snippet use(slot: Slot, id: string, title: string)}
  <button class="use" aria-pressed={picks[slot] === id} onclick={() => pick(slot, id)}>{title}{picks[slot] === id ? ' ✓' : ''}</button>
{/snippet}

{#if tab === 'Bars'}
  {#each shown as design (design.id)}
    {@const Design = design.default}
    <section>
      {#if selected === 'all'}<h2><button onclick={() => { selected = design.id; scrollTo(0, 0); }}>{design.meta.title}</button></h2>{/if}
      <Stage height={selected === 'all' ? (design.id.startsWith('spine') ? 540 : design.id === 'pennant-3' ? 340 : 300) : 600}>
        <Design {hud} onDeck={note('Deck opened')} onSettings={note('Settings opened')} />
      </Stage>
    </section>
  {/each}
{:else if tab === 'Items'}
  {#each frames as frame (frame.id)}
    <section class="tile">
      {@render use('item', frame.id, frame.title)}
      <div class="row">{#each take(itemPool, 9) as item (item.id)}<frame.component {item} size={56} />{/each}</div>
      <div class="row">{#each hud.consumables as item (item.id)}<frame.component {item} size={56} />{/each}</div>
    </section>
  {/each}
{:else if tab === 'Health and Stability'}
  <div class="row icons">
    <span>Stability colour</span>
    {#each stabilityColours as entry (entry.id)}
      <button class="use" aria-pressed={picks.stabilityColour === entry.id} onclick={() => pick('stabilityColour', entry.id)}><i class="swatch" style:background="linear-gradient({entry.lit}, {entry.deep})"></i> {entry.title}</button>
    {/each}
  </div>
  <div class="row icons">
    <span>Stability icon</span>
    {#each stabilityIcons as entry (entry.id)}
      <button class="use" aria-pressed={picks.stabilityIcon === entry.id} onclick={() => pick('stabilityIcon', entry.id)}><entry.icon size={18} /> {entry.title}</button>
    {/each}
  </div>
  <div class="grid">
    {#each vitals as vital (vital.id)}
      <section class="tile">
        {@render use('vitals', vital.id, vital.title)}
        <div class="row"><vital.component {hud} icon={parts.stabilityIcon} /></div>
        <div class="row"><vital.component {hud} layout="column" icon={parts.stabilityIcon} /></div>
      </section>
    {/each}
  </div>
{:else if tab === 'Convergence'}
  <div class="grid">
    {#each convergences as entry (entry.id)}
      <section class="tile">
        {@render use('convergence', entry.id, entry.title)}
        <div class="row"><entry.component value={hud.convergence} size={96} /><entry.component value={hud.convergence} size={40} /></div>
        <div class="row">{#each [0, 3, 6, 10] as value (value)}<entry.component {value} size={44} />{/each}</div>
      </section>
    {/each}
  </div>
{:else if tab === 'Deck'}
  <div class="grid">
    {#each decks as entry (entry.id)}
      <section class="tile">
        {@render use('deck', entry.id, entry.title)}
        <div class="row"><entry.component {hud} onclick={note('Deck opened')} width={64} /><entry.component {hud} onclick={note('Deck opened')} /></div>
      </section>
    {/each}
  </div>
{:else}
  <div class="grid">
    {#each settings as entry (entry.id)}
      <section class="tile">
        {@render use('settings', entry.id, entry.title)}
        <div class="row"><entry.component onclick={note('Settings opened')} size={96} /><entry.component onclick={note('Settings opened')} /></div>
      </section>
    {/each}
  </div>
{/if}

<style>
  .bar { display: grid; gap: .75rem; margin-bottom: 1.5rem; }
  .picks, .controls { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1.25rem; }
  .picks { gap: .4rem; }
  .picks button { padding: .3rem .75rem; border: 1px solid var(--line); border-radius: 3px; background: none; color: var(--muted); }
  .picks button[aria-pressed='true'] { color: var(--gold-bright); border-color: var(--gold); background: var(--panel-raised); }
  label { display: inline-flex; align-items: center; gap: .4rem; font-size: .9rem; color: var(--muted); }
  input { width: 6rem; accent-color: var(--gold); }
  label output { min-width: 2.2em; font-variant-numeric: lining-nums tabular-nums; }
  select { color: var(--ink); background: var(--panel); border: 1px solid var(--line); font: inherit; }
  .opened { display: block; height: 1.4rem; color: var(--gold); }
  section { margin-bottom: 1.5rem; }
  h2 { font-size: 1.05rem; margin-bottom: .4rem; }
  h2 button { padding: 0; border: 0; background: none; font: inherit; }
  .tabs { border-bottom: 1px solid var(--line); padding-bottom: .75rem; }
  .values { margin-bottom: .5rem; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(27rem, 1fr)); gap: 1rem; }
  .tile { padding: 1rem; border: 1px solid var(--line); background: #140f15; }
  .row { display: flex; flex-wrap: wrap; align-items: center; gap: 1.25rem; min-height: 4.5rem; padding-top: .75rem; }
  .swatch { width: .9rem; height: .9rem; border-radius: 50%; border: 1px solid #c9a45c99; }
  .icons { min-height: 0; padding: 0 0 1rem; gap: .5rem; }
  .use { display: inline-flex; align-items: center; gap: .35rem; padding: .3rem .75rem; border: 1px solid var(--line); border-radius: 3px; background: none; color: var(--muted); font-family: var(--font-display); }
  .use[aria-pressed='true'] { color: var(--gold-bright); border-color: var(--gold); background: var(--panel-raised); }
</style>
