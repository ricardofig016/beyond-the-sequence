<script lang="ts">
  import { itemCatalog } from '../ui/itemCatalog';
  import { pathways } from '../ui/pathwayCatalog';
  import { symbol } from '../ui/theme';

  const items = [...itemCatalog.items].sort((a, b) => a.name.localeCompare(b.name));

  let folder = $state('');
  let selectedId = $state(items.find((item) => !item.path.includes('/'))?.id);
  let parchment = $state(false);
  const prefix = $derived(folder ? `${folder}/` : '');
  const visibleItems = $derived(items.filter((item) => item.path.startsWith(prefix) && !item.path.slice(prefix.length).includes('/')));
  const folders = $derived([...new Set(items
    .filter((item) => item.path.startsWith(prefix) && item.path.slice(prefix.length).includes('/'))
    .map((item) => item.path.slice(prefix.length).split('/')[0]))].sort());
  const selected = $derived(items.find((item) => item.id === selectedId));
  const grade = $derived(selected?.canon.danger.classifications?.find(({ system }) => system === 'orthodox_churches'));

  function openFolder(path: string) {
    folder = path;
    const nextPrefix = path ? `${path}/` : '';
    selectedId = items.find((item) => item.path.startsWith(nextPrefix) && !item.path.slice(nextPrefix.length).includes('/'))?.id;
  }

  const label = (token: string) => token.replaceAll('_', ' ');
  const tags = $derived([
    ...(selected?.canon.types ?? []).map(label),
    ...(grade?.grade != null ? [`grade ${grade.grade}${grade.code ? ` (${grade.code})` : ''}`] : []),
    ...(selected?.canon.mysticalAssociations?.pathways ?? []).map(({ pathway }) => label(pathway)),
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

<div class="layout" class:parchment class:detail={!!selected}>
  <ul class="shelf">
    {#if folder}
      <li>
        <button class="folder-slot" onclick={() => openFolder(folder.split('/').slice(0, -1).join('/'))}>
          <span class="thumb"><span class="back-icon" aria-hidden="true">←</span></span>
          Back
        </button>
      </li>
    {/if}
    {#each folders as name (name)}
      <li>
        <button class="folder-slot" onclick={() => openFolder(`${prefix}${name}`)}>
          <span class="thumb">
            {#if folder === 'potions' && pathways.some(({ id }) => id === name)}
              <img src={symbol(name, 'color')} alt="" />
            {:else}
              <span class="folder-icon" aria-hidden="true"></span>
            {/if}
          </span>
          <span class="folder-name">{name.replaceAll('-', ' ')}</span>
        </button>
      </li>
    {/each}
    {#each visibleItems as item (item.id)}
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

  {#if selected}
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
  {/if}
</div>

<style>
  header { margin-bottom: 1.5rem; }
  h1 { font-size: clamp(1.5rem, 4vw, 2rem); }
  p { margin: .5rem 0; }
  header p, .tags, .missing { color: var(--muted); }
  .backdrops { display: flex; gap: .5rem; }
  .backdrops button { padding: .45rem .75rem; }
  .backdrops [aria-pressed='true'] { border-color: var(--gold-bright); color: var(--gold-bright); }

  .layout { display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; gap: 1.5rem; --art: transparent; }
  .layout.detail { grid-template-columns: minmax(0, 1fr) minmax(0, 24rem); }
  .layout.parchment { --art: #e8dcc0; }
  .shelf { display: grid; grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr)); gap: .75rem; padding: 0; margin: 0; list-style: none; }
  .shelf button { display: grid; grid-template-rows: auto 1fr; align-items: center; gap: .5rem; width: 100%; height: 100%; padding: .5rem; border: 1px solid var(--line); background: none; color: var(--ink); font: inherit; line-height: 1.2; cursor: pointer; }
  .shelf button:hover { background: var(--panel); }
  .shelf button[aria-pressed='true'] { border-color: var(--gold-bright); background: var(--panel); }
  .thumb, .stage { display: grid; place-items: center; min-width: 0; background: var(--art); }
  .thumb { height: 8rem; }
  .thumb img { max-width: 100%; max-height: 8rem; object-fit: contain; }
  .folder-slot .thumb { background: none; }
  .folder-name { text-transform: capitalize; }
  .folder-icon { position: relative; width: 3.5rem; height: 2.4rem; border: 1px solid var(--gold-bright); border-radius: .2rem; background: var(--panel); }
  .folder-icon::before { content: ''; position: absolute; left: -.05rem; top: -.5rem; width: 1.4rem; height: .5rem; border: 1px solid var(--gold-bright); border-bottom: 0; border-radius: .2rem .2rem 0 0; background: var(--panel); }
  .back-icon { font-size: 2rem; color: var(--gold-bright); }
  .stage { height: 16rem; margin-bottom: 1rem; }
  .stage img { max-width: 100%; max-height: 16rem; object-fit: contain; }
  .parchment .missing { color: #281d22; }

  article { padding: 1rem; border: 1px solid var(--line); background: var(--panel); }
  h3 { margin: 1rem 0 .35rem; font-size: 1rem; }
  article ul { margin: 0; padding-inline-start: 1.1rem; }
  .tags { text-transform: capitalize; }
  strong { text-transform: capitalize; }
  a { display: inline-block; margin-top: 1rem; color: var(--gold-bright); }

  @media (max-width: 48rem) {
    .layout.detail { grid-template-columns: minmax(0, 1fr); }
    article { order: -1; }
  }
</style>
