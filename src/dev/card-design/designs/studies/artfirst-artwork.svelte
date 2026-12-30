<script lang="ts" module>
  export const meta = {
    title: 'Artwork plan',
    kind: 'study' as const,
    uses: ['room' as const, 'card' as const],
    note: 'One 4:5 painting per card, its safe area, how both art-first fronts frame it, and an art brief to copy. Use "Try an image" to test a painting.',
  };
</script>

<script lang="ts">
  import CardStage from '../../../../ui/CardStage.svelte';
  import type { StudyProps } from '../../model.ts';
  import Painting from '../../parts/artfirst/Painting.svelte';
  import Keyhole from '../fronts/artfirst-keyhole.svelte';
  import Shard from '../fronts/artfirst-shard.svelte';

  let { card, challenge }: StudyProps = $props();
  let peek = $derived(challenge);
  let copied = $state(false);

  const brief = $derived(`Card illustration for "${card.name}", a deckbuilder set in the world of Lord of the Mysteries (Victorian occult, gaslight, secret rituals).

MOMENT: [one sentence: who does what, to whom, where. Show the action the card performs: ${card.challenges[challenge]?.text || '...'}]
SUBJECT: [one figure or one object. Face, hand or object that tells the story]
SETTING: [place and time of night; two or three props at most]
ACCENT LIGHT: ${card.pathways.length ? card.pathways.map((pathway) => `${pathway.color} (${pathway.name})`).join(' and ') : 'warm gaslight, no pathway colour'}

STYLE: painted illustration in oil or gouache with visible brushwork; late 19th century clothing and architecture; deep shadow, one strong key light plus the accent light; muted browns, black and ivory so the accent reads; uneasy, quiet, occult. Not anime, not 3D render, not photographic.

FORMAT: portrait 4:5, at least 1600 x 2000 px, full bleed, PNG.
COMPOSITION: the focal point (face or object) 36% from the top, centred. Keep it inside a circle 60% of the width. Keep the whole subject between 10% and 90% across and 8% and 64% down. The bottom third must be dark, low detail: the card text covers it. Corners may be cut off.
MUST NOT CONTAIN: text, letters, signature, watermark, frame, border, card layout, UI.
THUMBNAIL TEST: the silhouette still reads when the image is 172 px wide.`);

  async function copy() {
    await navigator.clipboard.writeText(brief);
    copied = true;
  }
</script>

<div class="board">
  <section class="row">
    <figure>
      <div class="master">
        <Painting {card} clear={300} />
        <svg viewBox="0 0 400 500" aria-label="Safe area">
          <rect class="covered" x="0" y="320" width="400" height="180" />
          <rect x="40" y="40" width="320" height="280" />
          <circle cx="200" cy="180" r="120" />
          <path d="M188 180H212M200 168V192" />
          <text x="46" y="60">subject</text>
          <text x="200" y="88">focal circle, 60% of width</text>
          <text x="200" y="420">calm and dark: covered by text</text>
        </svg>
      </div>
      <figcaption>The master: 4:5, focal point at 50% / 36%</figcaption>
    </figure>
    <figure>
      <CardStage scale={0.8}><Keyhole {card} challenge={peek} onchallenge={(next) => (peek = next)} /></CardStage>
      <figcaption>Keyhole: a 344 × 430 frame behind a 340 circle</figcaption>
    </figure>
    <figure>
      <CardStage scale={0.8}><Shard {card} challenge={peek} onchallenge={(next) => (peek = next)} /></CardStage>
      <figcaption>Shard: a 360 × 450 frame, edge to edge</figcaption>
    </figure>
  </section>

  <section class="columns">
    <div>
      <h3>Files</h3>
      <table>
        <tbody>
          <tr><th>Supplied</th><td>4:5 PNG, 1600 × 2000 or larger, opaque</td></tr>
          <tr><th>Source kept in</th><td><code>src/art/cards/source/&lt;card-id&gt;.png</code></td></tr>
          <tr><th>Shipped</th><td><code>src/art/cards/&lt;card-id&gt;.webp</code>, 800 × 1000, quality 82</td></tr>
          <tr><th>Why 800</th><td>360 px face × 1.1 largest zoom × 2 pixel ratio = 792</td></tr>
          <tr><th>Resize</th><td><code>magick in.png -resize 800x1000^ -gravity north -extent 800x1000 -quality 82 out.webp</code></td></tr>
        </tbody>
      </table>
      <h3>Style</h3>
      <p>Gaslit oil or gouache painting. One figure or one object, caught mid-action. The pathway colour appears as light inside the scene, so the art and the frame agree. Generic cards use plain gaslight.</p>
      <h3>Until a painting arrives</h3>
      <p>The current line drawing sits on a glow in the pathway's colour, or grey for a generic card. It looks deliberate and needs no new file. A supplied painting replaces both.</p>
    </div>
    <div>
      <h3>Art brief for this card</h3>
      <textarea readonly rows="22" value={brief}></textarea>
      <button onclick={copy}>{copied ? 'Copied' : 'Copy brief'}</button>
    </div>
  </section>
</div>

<style>
  .board { display: grid; gap: 2rem; }
  .row { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-end; gap: 2.5rem; }
  figure { display: grid; justify-items: center; gap: 1rem; margin: 0; }
  figcaption { font-size: .85rem; color: var(--muted); }
  .master { position: relative; width: 320px; height: 400px; }
  .master svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; stroke: #fff; stroke-width: 2; stroke-dasharray: 7 5; }
  .master .covered { fill: #000a; stroke: none; }
  .master text { fill: #fff; stroke: #000; stroke-width: 4; stroke-dasharray: none; paint-order: stroke; font-size: 17px; text-anchor: middle; }
  .master text:first-of-type { text-anchor: start; }
  .columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(22rem, 1fr)); gap: 2rem; }
  h3 { margin: 0 0 .5rem; font-family: var(--font-display); color: var(--gold); }
  p { margin: 0 0 1.25rem; }
  table { width: 100%; margin-bottom: 1.25rem; border-collapse: collapse; font-size: .9rem; }
  th, td { padding: .35rem .5rem; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
  th { white-space: nowrap; color: var(--muted); font-weight: 400; }
  code { font-size: .8rem; overflow-wrap: anywhere; }
  textarea { box-sizing: border-box; width: 100%; padding: .75rem; font: .85rem/1.45 var(--font-body); color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: 3px; resize: vertical; }
  button { margin-top: .5rem; padding: .4rem 1rem; font: inherit; color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: 3px; }
</style>
