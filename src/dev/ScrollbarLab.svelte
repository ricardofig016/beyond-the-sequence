<script lang="ts">
  import { scrollbars } from './scrollbars.ts';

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
      <!-- The deck view's shape only: real cards made the whole page slow to scroll. -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scrolling box needs the keyboard) -->
      <div class="deck sb-{design.id}" role="region" aria-label="{design.name} preview" tabindex="0">
        {#each { length: 7 } as _, index (index)}
          <i></i>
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
  .deck { display: flex; flex-wrap: wrap; justify-content: center; align-content: flex-start; gap: 1rem; height: 20rem; overflow-y: auto; padding: 1rem; background: rgb(6 4 8 / .96); }
  .deck i { width: 130px; height: 181px; border: 2px solid #a98240; border-radius: 6px; background: linear-gradient(#2a2029 55%, #1d161c 55%); box-shadow: inset 0 0 0 3px #0b0709, inset 0 0 0 4px #a9824088; }
  .btn { padding: .55rem .75rem; }
  .btn[aria-pressed='true'] { background: var(--gold); color: var(--bg); }
</style>
