<script lang="ts" module>
  export const meta = {
    title: 'Reliquary',
    kind: 'front' as const,
    note: 'A shaped brass object: arched art, folded name ribbon, wax seals for pathway and Sequence, and challenge medallions that switch the text.',
  };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';
  import { bands, colorsOf } from '../../parts/palette.ts';
  import Seal from '../../parts/Seal.svelte';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const effect = $derived(card.challenges[challenge]);
  const tint = $derived(challengeInfo[challenge].tint);
  const silhouette = 'M30 6H330L342 22L356 34V430L338 452L322 486L224 490L180 502L136 490L38 486L22 452L4 430V34L18 22Z';
</script>

<article class:dim={!effect} style:--tint={tint} style:--bands={bands(colorsOf(card), 165)}>
  <div class="shell" style:clip-path="path('{silhouette}')"></div>
  <svg class="trim" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <path d={silhouette} stroke={card.upgraded ? '#ffe29a' : '#0b0807'} stroke-width={card.upgraded ? 7 : 3} />
    <path d="M34 18H326L344 40V424L316 472L222 476L180 488L138 476L44 472L16 424V40Z" stroke="#e8d5a4" stroke-opacity=".35" stroke-width="1.5" />
    <path d="M34 262V104C34 56 106 36 180 22C254 36 326 56 326 104V262Z" stroke="#c9a45c" stroke-width="7" />
    <path d="M34 262V104C34 56 106 36 180 22C254 36 326 56 326 104V262Z" stroke="#241a10" stroke-width="2" />
  </svg>
  <div class="art"><Artwork {card} /></div>

  <div class="ribbon">
    <svg viewBox="0 0 372 72" aria-hidden="true">
      <path d="M2 22L34 18V62L2 68L14 45ZM370 22L338 18V62L370 68L358 45Z" fill="#8d7750" stroke="#1c140c" stroke-width="2" />
      <path d="M20 14Q186 -8 352 14V56Q186 34 20 56Z" fill="#e2cfa3" stroke="#1c140c" stroke-width="2.5" />
      <path d="M26 20Q186 0 346 20M26 49Q186 28 346 49" fill="none" stroke="#7d6337" stroke-width="1.5" />
    </svg>
    <h4 data-fit style:font-size="{Math.min(23, 360 / card.name.length)}px">{card.name}</h4>
  </div>

  <div class="modes" role="group" aria-label="Challenge">
    {#each challengeTypes as type (type)}
      {@const Icon = challengeInfo[type].icon}
      <button style:--mode={challengeInfo[type].tint} class:off={!card.challenges[type]} aria-pressed={challenge === type}
        title={challengeInfo[type].label} aria-label={challengeInfo[type].label} onclick={() => onchallenge(type)}><Icon size={22} /></button>
    {/each}
  </div>

  <div class="text" class:long={!!effect?.methods.length && effect.text.length > 60} data-fit>
    {#if effect}
      {#if effect.methods.length}
        <ul>
          {#each effect.methods as method (method)}
            {@const info = methodInfo[method]}
            <li title={info.label}><info.icon size={28} aria-label={info.label} /></li>
          {/each}
        </ul>
      {/if}
      {#if effect.text}<p>{effect.text}</p>{/if}
    {:else}
      <p class="none">No use in {challengeInfo[challenge].label.toLowerCase()}.</p>
    {/if}
  </div>

  <div class="cost"><Cost {card} variant="flame" size={94} /></div>
  <div class="seals">
    {#each card.pathways as pathway (pathway.id)}<Seal {pathway} size={46} />{/each}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; }
  .shell, .trim { position: absolute; inset: 0; }
  .shell { background: radial-gradient(circle at 50% 30%, transparent 30%, rgb(0 0 0 / .55)), repeating-linear-gradient(115deg, transparent 0 3px, rgb(255 255 255 / .03) 3px 4px), linear-gradient(rgb(20 14 12 / .42), rgb(20 14 12 / .42)), var(--bands); }
  .trim { overflow: visible; }
  .art { position: absolute; left: 34px; top: 22px; width: 292px; height: 240px; z-index: 0; overflow: hidden; background: radial-gradient(circle at 50% 45%, #41303f, #0c080c 75%);
    clip-path: path('M4 240V82C4 40 72 18 146 4C220 18 288 40 288 82V240Z'); }
  .dim .art, .dim .ribbon { filter: grayscale(.9) brightness(.65); }
  .ribbon { position: absolute; left: -6px; top: 232px; width: 372px; height: 72px; filter: drop-shadow(0 5px 4px rgb(0 0 0 / .5)); }
  .ribbon svg { position: absolute; inset: 0; }
  h4 { position: absolute; left: 36px; right: 36px; top: 11px; height: 36px; overflow: hidden; white-space: nowrap; text-align: center; font: 700 23px/36px var(--font-display); color: #23170c; }
  .modes { position: absolute; top: 284px; left: 0; right: 0; display: flex; justify-content: center; gap: 14px; z-index: 1; }
  button { display: grid; place-items: center; width: 42px; height: 42px; padding: 0; border: 3px solid #a88a50; border-radius: 50%; background: #1b1416; color: var(--mode); box-shadow: 0 3px 6px rgb(0 0 0 / .6); }
  button[aria-pressed='true'] { background: var(--mode); border-color: #ffedb8; color: #150e0c; }
  button.off { opacity: 1; filter: grayscale(1) brightness(.55); }
  .text { position: absolute; left: 28px; right: 28px; top: 332px; height: 126px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 6px; padding: 4px 8px;
    border-radius: 4px 4px 30px 30px; border: 2px solid color-mix(in srgb, var(--tint) 65%, #1a1210); background: radial-gradient(ellipse at 50% 0, color-mix(in srgb, var(--tint) 30%, #1d1617), #171112); text-align: center; }
  p { margin: 0; font-size: 23px; line-height: 27px; }
  .none { font-style: italic; color: var(--muted); }
  .long { gap: 2px; }
  .long p { font-size: 20px; line-height: 23px; }
  ul { display: flex; gap: 10px; margin: 0; padding: 0; list-style: none; }
  li { display: grid; place-items: center; width: 40px; height: 40px; rotate: 45deg; border: 2px solid #7fbde4; border-radius: 6px; background: #13222e; color: #cdeaff; }
  li :global(svg) { rotate: -45deg; }
  .cost { position: absolute; left: -22px; top: -18px; }
  .seals { position: absolute; left: 0; right: 0; bottom: -8px; display: flex; justify-content: center; gap: 12px; }
</style>
