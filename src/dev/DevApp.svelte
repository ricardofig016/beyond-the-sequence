<script lang="ts">
  import Tooltips from '../ui/Tooltips.svelte';
  import CardDesignLab from './card-design/CardDesignLab.svelte';
  import CardLab from './CardLab.svelte';
  import CursorLab from './CursorLab.svelte';
  import RunBarLab from './run-bar/RunBarLab.svelte';
  import ScrollbarLab from './ScrollbarLab.svelte';
  import FaviconLab from './FaviconLab.svelte';
  import ItemLab from './ItemLab.svelte';
  import favicon from '../art/identity/liquid-garnet-glass-glint.svg';

  let { page }: { page: 'hub' | 'run-bar' | 'cards' | 'card-design' | 'cursors' | 'scrollbars' | 'favicons' | 'items' } = $props();
  const titles = { hub: 'Dev workshop', 'run-bar': 'Run bar', cards: 'Cards', 'card-design': 'Card designs', cursors: 'Cursors', scrollbars: 'Scrollbars', favicons: 'Favicons', items: 'Beyonder items' };
  const gameUrl = import.meta.env.BASE_URL;
  const hubUrl = `${gameUrl}dev/`;
  const runBarUrl = `${hubUrl}run-bar`;
  const cardUrl = `${hubUrl}cards`;
  const designUrl = `${hubUrl}card-design`;
  const cursorUrl = `${hubUrl}cursors`;
  const scrollbarUrl = `${hubUrl}scrollbars`;
  const faviconUrl = `${hubUrl}favicons`;
  const itemUrl = `${hubUrl}items`;
</script>

<svelte:head>
  <title>{titles[page]} | Beyond the Sequence</title>
</svelte:head>

<Tooltips />

<div class="workshop">
  <nav aria-label="Workshop">
    <a class="brand" href={hubUrl} aria-current={page === 'hub' ? 'page' : undefined}>
      <img src={favicon} width="26" height="26" alt="" /> Dev workshop
    </a>
    <a href={runBarUrl} aria-current={page === 'run-bar' ? 'page' : undefined}>Run bar</a>
    <a href={cardUrl} aria-current={page === 'cards' ? 'page' : undefined}>Cards</a>
    <a href={designUrl} aria-current={page === 'card-design' ? 'page' : undefined}>Card designs</a>
    <a href={cursorUrl} aria-current={page === 'cursors' ? 'page' : undefined}>Cursors</a>
    <a href={scrollbarUrl} aria-current={page === 'scrollbars' ? 'page' : undefined}>Scrollbars</a>
    <a href={faviconUrl} aria-current={page === 'favicons' ? 'page' : undefined}>Favicons</a>
    <a href={itemUrl} aria-current={page === 'items' ? 'page' : undefined}>Beyonder items</a>
    <a class="game" href={gameUrl}>Back to game ↗</a>
  </nav>

  <main>
    {#if page === 'hub'}
      <h1>Dev workshop</h1>
      <a class="entry" href={runBarUrl}>
        <div>
          <h2>Run bar</h2>
        </div>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
      <a class="entry" href={cardUrl}>
        <div>
          <h2>Cards</h2>
        </div>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
      <a class="entry" href={designUrl}>
        <div>
          <h2>Card designs</h2>
        </div>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
      <a class="entry" href={cursorUrl}>
        <div>
          <h2>Cursors</h2>
        </div>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
      <a class="entry" href={scrollbarUrl}>
        <div>
          <h2>Scrollbars</h2>
        </div>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
      <a class="entry" href={faviconUrl}>
        <div>
          <h2>Favicons</h2>
        </div>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
      <a class="entry" href={itemUrl}>
        <div>
          <h2>Beyonder items</h2>
        </div>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
    {:else if page === 'run-bar'}
      <RunBarLab />
    {:else if page === 'cards'}
      <CardLab />
    {:else if page === 'card-design'}
      <CardDesignLab />
    {:else if page === 'cursors'}
      <CursorLab />
    {:else if page === 'scrollbars'}
      <ScrollbarLab />
    {:else if page === 'items'}
      <ItemLab />
    {:else}
      <FaviconLab />
    {/if}
  </main>
</div>

<style>
  :global(html) { scrollbar-gutter: stable; }
  /* app.css only gives the custom cursors to buttons, links and the page; browsers draw their own on other controls. */
  @media (hover: hover) and (pointer: fine) and (forced-colors: none) {
    .workshop :global(:is(select, summary, input:is([type='checkbox'], [type='radio'], [type='range'], [type='file']), label:has(> input:is([type='checkbox'], [type='radio'])), [role='button'])),
    .workshop :global(input::file-selector-button) { cursor: url('../art/cursors/brass-hand.svg') 11 3, pointer; }
    .workshop :global(label:not(:has(> input:is([type='checkbox'], [type='radio'])))) { cursor: url('../art/cursors/needle.svg') 4 3, auto; }
    .workshop :global(:is(button, select, input):disabled) { cursor: url('../art/cursors/needle.svg') 4 3, auto; }
  }
  .workshop { width: min(100% - 2rem, 90rem); margin-inline: auto; }
  nav { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1.5rem; padding: 1rem 0; border-bottom: 1px solid var(--line); }
  nav a { color: var(--muted); text-decoration: none; }
  nav a:is(:hover, [aria-current]) { color: var(--gold-bright); }
  .brand { display: inline-flex; align-items: center; gap: .55rem; font-family: var(--font-display); }
  .game { margin-inline-start: auto; }
  main { padding: clamp(1.75rem, 5vw, 4rem) 0 3rem; }
  h1 { font-size: clamp(1.5rem, 4vw, 2rem); margin-bottom: 1rem; }
  .entry { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem; border-block: 1px solid var(--line); text-decoration: none; }
  .entry + .entry { border-top: 0; }
  .entry:hover { background: var(--panel); }
  .entry h2, .arrow { color: var(--ink); }
  .entry h2 { margin: .35rem 0; }
  .arrow { font-size: 1.5rem; }
</style>
