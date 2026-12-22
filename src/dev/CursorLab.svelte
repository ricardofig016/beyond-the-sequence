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
    { name: 'Brass hand', note: 'Current in-game pointer', image: brassHand, tip: '11 3' },
    { name: 'Cuffless brass hand', note: 'Original upright hand without the sleeve', image: cufflessBrassHand, tip: '11 3' },
    { name: 'Slim brass hand', note: 'Original upright hand, with a narrower silhouette', image: slimBrassHand, tip: '11 3' },
    { name: 'Flat brass hand', note: 'Original silhouette without highlights', image: flatBrassHand, tip: '11 3' },
    { name: 'Muted brass hand', note: 'Original hand in a softer, darker brass', image: mutedBrassHand, tip: '11 3' },
    { name: 'Angled brass hand', note: 'Points up-left, with the same click point as the normal needle', image: angledBrassHand, tip: '4 3' },
    { name: 'Inlaid needle', note: 'Brass arrow with a burgundy enamel inlay', image: inlaidNeedle, tip: '4 3' },
    { name: 'Ivory quill', note: 'Feather pen with the click point at its nib', image: quill, tip: '4 26' },
    { name: 'Gloved hand', note: 'Ivory glove with a narrow brass cuff', image: glovedHand, tip: '7 4' },
    { name: 'Wax seal', note: 'Occult mark with a centered click point', image: seal, tip: '15 15' },
  ];

  let lastClick = $state('');
</script>

<header>
  <h1>Cursor lab</h1>
  <p>Hover over the dark and light targets to try each pointer at its actual size.</p>
  <div class="baseline"><img src={needle} alt="" width="32" height="32" /> Normal needle · unchanged</div>
</header>

<ul class="comparison">
  {#each options as option (option.name)}
    <li style:--sample-cursor={`url("${option.image}") ${option.tip}, pointer`}>
      <img src={option.image} width="40" height="40" alt="" />
      <div class="details">
        <h2>{option.name}</h2>
        <span>{option.note}</span>
      </div>
      <div class="controls">
        <button class="btn target" aria-label={`Try ${option.name} on dark`} onclick={() => (lastClick = `${option.name} on dark`)}>Dark</button>
        <button class="btn target parchment" aria-label={`Try ${option.name} on light`} onclick={() => (lastClick = `${option.name} on light`)}>Light</button>
      </div>
    </li>
  {/each}
</ul>

<div class="status" role="status">{lastClick ? `Last click · ${lastClick}` : 'Click any target to test where the pointer lands. Nothing changes in the game.'}</div>

<style>
  header { margin-bottom: 1.5rem; }
  h1 { font-size: clamp(1.5rem, 4vw, 2rem); }
  h2 { font-size: 1rem; }
  p { margin: .5rem 0; }
  .baseline { display: flex; align-items: center; gap: .55rem; }
  p, .baseline, .details span, .status { color: var(--muted); }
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
