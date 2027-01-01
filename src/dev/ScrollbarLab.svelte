<script lang="ts">
  import Card from '../ui/Card.svelte';
  import { pathways } from '../ui/pathwayCatalog';
  import { STARTING_DECK } from '../engine/deck.ts';
  import { scrollbars } from './scrollbars.ts';

  const run = pathways.find((pathway) => pathway.id === 'fool')!;

  // The design tried on the tab's own scrollbar. A reload brings the game's back.
  let active = $state('fading-thread');

  // One class per design, worn by its preview and, when tried, by the page.
  const styles = scrollbars.map((design) => design.css(`.sb-${design.id}`)).join('\n');

  function tryOnTab(id: string) {
    active = id;
    const root = document.documentElement;
    // Chrome takes the page's bar from the body if that has one, so both wear the class.
    root.className = document.body.className = `sb-${id}`;
    // It also keeps drawing the old bar when only the styles change, so take it away for one layout.
    root.style.overflow = 'hidden';
    void root.offsetHeight;
    root.style.overflow = '';
  }
</script>

<svelte:head>
  {@html `<style>${styles}</style>`}
</svelte:head>

<header>
  <h1>Scrollbars</h1>
</header>

<ul>
  {#each scrollbars as design (design.id)}
    <li>
      <div class="name">
        <h2>{design.name}</h2>
        <button class="btn" aria-label={`Try ${design.name} in this tab`} aria-pressed={active === design.id} onclick={() => tryOnTab(design.id)}>Try</button>
      </div>
      <!-- A small copy of the deck view, to scroll. -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scrolling box needs the keyboard) -->
      <div class="deck sb-{design.id}" role="region" aria-label="{design.name} preview" tabindex="0">
        {#each STARTING_DECK as cardId, index (index)}
          <Card {cardId} {run} />
        {/each}
      </div>
    </li>
  {/each}
</ul>

<style>
  header { margin-bottom: 1.5rem; }
  h1 { font-size: clamp(1.5rem, 4vw, 2rem); }
  h2 { font-size: 1.1rem; }
  ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr)); gap: 1.25rem; margin: 0; padding: 0; list-style: none; }
  li { min-width: 0; border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
  .name { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .6rem .75rem; border-bottom: 1px solid var(--line); background: var(--panel); }
  .deck { --card-scale: .36; display: flex; flex-wrap: wrap; justify-content: center; align-content: flex-start; gap: 1rem; height: 20rem; overflow-y: auto; padding: 1rem; background: rgb(6 4 8 / .96); }
  .btn { padding: .55rem .75rem; }
  .btn[aria-pressed='true'] { background: var(--gold); color: var(--bg); }
</style>
