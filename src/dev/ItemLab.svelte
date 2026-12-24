<script lang="ts">
  import { parse } from 'yaml';
  import { potion } from '../ui/theme';
  import type { pathwayColors } from '../ui/theme';

  // Only the fields this page shows. The full shape is in the Beyonder item schema.
  interface Item {
    id: string;
    name: string;
    canon: {
      types: string[] | null;
      description?: string;
      appearance: { forms?: { name: string; description?: string }[] };
      functions: { name?: string; description: string }[] | null;
      danger: {
        downsides: { description: string }[] | null;
        classifications?: { system: string; grade: number | string | null; code?: string }[];
      };
      mysticalAssociations?: { pathways?: { pathway: string }[] };
      potion?: { pathway: string; targetSequence: number };
      references?: { url?: string }[];
    };
  }

  const records = import.meta.glob<string>('../content/beyonder-items/*.yaml', { eager: true, query: '?raw', import: 'default' });
  const art = import.meta.glob<string>('../art/beyonder-items/*.webp', { eager: true, import: 'default' });

  const items = Object.values(records)
    .map((source) => {
      const item = parse(source) as Item;
      const recipe = item.canon.potion;
      const image = recipe ? potion(recipe.pathway.replaceAll('_', '-') as keyof typeof pathwayColors, recipe.targetSequence) : art[`../art/beyonder-items/${item.id}.webp`];
      return { ...item, image };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  let selectedId = $state(items[0].id);
  let parchment = $state(false);
  const selected = $derived(items.find((item) => item.id === selectedId)!);
  const grade = $derived(selected.canon.danger.classifications?.find(({ system }) => system === 'orthodox_churches'));

  const label = (token: string) => token.replaceAll('_', ' ');
  const tags = $derived([
    ...(selected.canon.types ?? []).map(label),
    ...(grade?.grade != null ? [`grade ${grade.grade}${grade.code ? ` (${grade.code})` : ''}`] : []),
    ...(selected.canon.mysticalAssociations?.pathways ?? []).map(({ pathway }) => label(pathway)),
  ]);
</script>

<header>
  <h1>Beyonder item lab</h1>
  <p>{items.length} items. Pick one to check its art and record.</p>
  <div class="backdrops" role="group" aria-label="Art background">
    <button class="btn" aria-pressed={!parchment} onclick={() => (parchment = false)}>Dark</button>
    <button class="btn" aria-pressed={parchment} onclick={() => (parchment = true)}>Light</button>
  </div>
</header>

<div class="layout" class:parchment>
  <ul class="shelf">
    {#each items as item (item.id)}
      <li>
        <button aria-pressed={item.id === selectedId} onclick={() => (selectedId = item.id)}>
          <span class="thumb">
            {#if item.image}<img src={item.image} alt="" />{:else}<span class="missing">No art</span>{/if}
          </span>
          {item.name}
        </button>
      </li>
    {/each}
  </ul>

  <article aria-live="polite">
    <div class="stage">
      {#if selected.image}<img src={selected.image} alt={selected.name} />{:else}<span class="missing">No art on the wiki</span>{/if}
    </div>
    <h2>{selected.name}</h2>
    <p class="tags">{tags.join(' · ')}</p>
    {#if selected.canon.description}<p>{selected.canon.description}</p>{/if}

    <h3>Appearance</h3>
    <ul>
      {#each selected.canon.appearance.forms ?? [] as form (form.name)}
        <li><strong>{form.name}.</strong> {form.description}</li>
      {:else}
        <li>Unknown</li>
      {/each}
    </ul>

    <h3>Functions</h3>
    <ul>
      {#each selected.canon.functions ?? [] as power}
        <li>{#if power.name}<strong>{power.name}.</strong>{/if} {power.description}</li>
      {:else}
        <li>{selected.canon.functions ? 'None' : 'Unknown'}</li>
      {/each}
    </ul>

    <h3>Downsides</h3>
    <ul>
      {#each selected.canon.danger.downsides ?? [] as downside}
        <li>{downside.description}</li>
      {:else}
        <li>{selected.canon.danger.downsides ? 'None' : 'Unknown'}</li>
      {/each}
    </ul>

    {#if selected.canon.references?.[0]?.url}
      <a href={selected.canon.references[0].url} target="_blank" rel="noreferrer">Wiki page ↗</a>
    {/if}
  </article>
</div>

<style>
  header { margin-bottom: 1.5rem; }
  h1 { font-size: clamp(1.5rem, 4vw, 2rem); }
  p { margin: .5rem 0; }
  header p, .tags, .missing { color: var(--muted); }
  .backdrops { display: flex; gap: .5rem; }
  .backdrops button { padding: .45rem .75rem; }
  .backdrops [aria-pressed='true'] { border-color: var(--gold-bright); color: var(--gold-bright); }

  .layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 24rem); align-items: start; gap: 1.5rem; --art: transparent; }
  .layout.parchment { --art: #e8dcc0; }
  .shelf { display: grid; grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr)); gap: .75rem; padding: 0; margin: 0; list-style: none; }
  .shelf button { display: grid; grid-template-rows: auto 1fr; align-items: center; gap: .5rem; width: 100%; height: 100%; padding: .5rem; border: 1px solid var(--line); background: none; color: var(--ink); font: inherit; line-height: 1.2; cursor: pointer; }
  .shelf button:hover { background: var(--panel); }
  .shelf button[aria-pressed='true'] { border-color: var(--gold-bright); background: var(--panel); }
  .thumb, .stage { display: grid; place-items: center; min-width: 0; background: var(--art); }
  .thumb { height: 8rem; }
  .thumb img { max-width: 100%; max-height: 8rem; object-fit: contain; }
  .stage { height: 16rem; margin-bottom: 1rem; }
  .stage img { max-width: 100%; max-height: 16rem; object-fit: contain; }
  .parchment .missing { color: #281d22; }

  article { position: sticky; top: 1rem; max-height: calc(100vh - 2rem); overflow-y: auto; padding: 1rem; border: 1px solid var(--line); background: var(--panel); }
  h3 { margin: 1rem 0 .35rem; font-size: 1rem; }
  article ul { margin: 0; padding-inline-start: 1.1rem; }
  .tags { text-transform: capitalize; }
  strong { text-transform: capitalize; }
  a { display: inline-block; margin-top: 1rem; color: var(--gold-bright); }

  @media (max-width: 48rem) {
    .layout { grid-template-columns: minmax(0, 1fr); }
    article { position: static; max-height: none; order: -1; }
  }
</style>
