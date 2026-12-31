<script lang="ts">
  import brassHand from '../art/cursors/brass-hand.svg';
  import needle from '../art/cursors/needle.svg';
  import cufflessBrassHand from './cursors/brass-hand-cuffless.svg';
  import angledBrassHand from './cursors/brass-hand-angled.svg';
  import slimBrassHand from './cursors/brass-hand-slim.svg';
  import flatBrassHand from './cursors/brass-hand-flat.svg';
  import mutedBrassHand from './cursors/brass-hand-muted.svg';
  import inlaidNeedle from './cursors/inlaid-needle.svg';
  import quill from './cursors/quill.svg';
  import glovedHand from './cursors/gloved-hand.svg';
  import seal from './cursors/seal.svg';

  const options = [
    { name: 'Brass hand', current: true, image: brassHand, tip: '11 3' },
    { name: 'Cuffless brass hand', image: cufflessBrassHand, tip: '11 3' },
    { name: 'Slim brass hand', image: slimBrassHand, tip: '11 3' },
    { name: 'Flat brass hand', image: flatBrassHand, tip: '11 3' },
    { name: 'Muted brass hand', image: mutedBrassHand, tip: '11 3' },
    { name: 'Angled brass hand', image: angledBrassHand, tip: '4 3' },
    { name: 'Inlaid needle', image: inlaidNeedle, tip: '4 3' },
    { name: 'Ivory quill', image: quill, tip: '4 26' },
    { name: 'Gloved hand', image: glovedHand, tip: '7 4' },
    { name: 'Wax seal', image: seal, tip: '15 15' },
  ];

  let lastClick = $state('');
</script>

<header>
  <h1>Cursors</h1>
  <div class="baseline"><img src={needle} alt="" width="32" height="32" /> Normal needle</div>
</header>

<ul class="comparison">
  {#each options as option (option.name)}
    <li style:--sample-cursor={`url("${option.image}") ${option.tip}, pointer`}>
      <img src={option.image} width="40" height="40" alt="" />
      <div class="details">
        <h2>{option.name}</h2>
        {#if option.current}<span>Current</span>{/if}
      </div>
      <div class="controls">
        <button class="btn target" aria-label={`Try ${option.name} on dark`} onclick={() => (lastClick = `${option.name} on dark`)}>Dark</button>
        <button class="btn target parchment" aria-label={`Try ${option.name} on light`} onclick={() => (lastClick = `${option.name} on light`)}>Light</button>
      </div>
    </li>
  {/each}
</ul>

<div class="status" role="status">{lastClick ? `Last click · ${lastClick}` : ''}</div>

<style>
  header { margin-bottom: 1.5rem; }
  h1 { font-size: clamp(1.5rem, 4vw, 2rem); }
  h2 { font-size: 1rem; }
  .baseline { display: flex; align-items: center; gap: .55rem; }
  .baseline, .details span, .status { color: var(--muted); }
  .comparison { max-width: 48rem; padding: 0; margin: 0; list-style: none; border-top: 1px solid var(--line); }
  li { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .75rem; padding: .6rem 0; border-bottom: 1px solid var(--line); }
  .controls { display: flex; gap: .5rem; }
  .controls button { padding: .55rem .75rem; }
  .parchment { background: #e8dcc0; color: #281d22; }
  .status { min-height: 1.5em; margin-top: 1rem; }

  @media (max-width: 32rem) {
    li { grid-template-columns: auto minmax(0, 1fr); }
    .controls { grid-column: 2; }
  }

  @media (hover: hover) and (pointer: fine) and (forced-colors: none) {
    li .target { cursor: var(--sample-cursor); }
  }
</style>
