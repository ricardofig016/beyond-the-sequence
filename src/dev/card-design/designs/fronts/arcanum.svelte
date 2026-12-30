<script lang="ts" module>
  export const meta = {
    title: 'Arcanum',
    kind: 'front' as const,
    note: 'A tarot card: the art fills the face, the Sequence is its Roman numeral, and bookmarks on the right edge switch challenges.',
  };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';
  import { bands, colorsOf, roman } from '../../parts/palette.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const effect = $derived(card.challenges[challenge]);
</script>

<article class:dim={!effect} class:upgraded={card.upgraded} style:--tint={challengeInfo[challenge].tint} style:--bands={bands(colorsOf(card), 180)}>
  <div class="face">
    <div class="art"><Artwork {card} /></div>
    <div class="scrim"></div>
  </div>
  <svg class="lines" viewBox="0 0 360 504" aria-hidden="true" fill="none" stroke="#e6cd8c">
    <path d="M30 12H330Q330 30 348 30V474Q330 474 330 492H30Q30 474 12 474V30Q30 30 30 12Z" stroke-width="2" />
    <path d="M34 18H326Q328 36 342 36V468Q328 468 326 486H34Q32 468 18 468V36Q32 36 34 18Z" stroke-width=".8" opacity=".6" />
  </svg>

  {#if card.pathways.length}
    <header>
      {#each card.pathways as pathway (pathway.id)}
        <span style:--path={pathway.color} title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}">
          <img src={pathway.symbol.line} alt={pathway.name} draggable="false" />{roman[pathway.sequence]}
        </span>
      {/each}
    </header>
  {/if}

  <div class="modes" role="group" aria-label="Challenge">
    {#each challengeTypes as type (type)}
      {@const Icon = challengeInfo[type].icon}
      {#if card.challenges[type]}
        <button style:--mode={challengeInfo[type].tint} aria-pressed={challenge === type} title={challengeInfo[type].label}
          aria-label={challengeInfo[type].label} onclick={() => onchallenge(type)}><Icon size={22} /></button>
      {/if}
    {/each}
  </div>

  <h4 data-fit style:font-size="{Math.min(26, 420 / card.name.length)}px">{card.name}</h4>

  <div class="text" class:long={!!effect?.methods.length && effect.text.length > 70} data-fit>
    {#if effect}
      {#if effect.methods.length}
        <ul>
          {#each effect.methods as method (method)}
            {@const info = methodInfo[method]}
            <li title={info.label}><info.icon size={30} aria-label={info.label} /></li>
          {/each}
        </ul>
      {/if}
      {#if effect.text}<p>{effect.text}</p>{/if}
    {:else}
      <p class="none">No use in {challengeInfo[challenge].label.toLowerCase()}.</p>
    {/if}
  </div>

  <div class="cost"><Cost {card} variant="eye" size={82} /></div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; }
  .face { position: absolute; inset: 0; overflow: hidden; border-radius: 16px; border: 6px solid transparent; background: linear-gradient(#171016, #171016) padding-box, var(--bands) border-box; box-shadow: 0 10px 24px rgb(0 0 0 / .55); }
  .upgraded .face { box-shadow: 0 0 0 3px #ffe29a, 0 0 26px #e6b94c; }
  .art { position: absolute; left: 0; right: 0; top: 0; height: 360px; background: radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--tint) 28%, #2a1d30), #0c080c 75%); }
  .art :global(svg) { color: #ffda96; }
  .scrim { position: absolute; inset: 0; background: linear-gradient(transparent 38%, #100a10 63%, color-mix(in srgb, var(--tint) 34%, #100a10)); }
  .dim .art { filter: grayscale(1) brightness(.55); }
  .lines { position: absolute; inset: 0; pointer-events: none; }
  header { position: absolute; top: 2px; left: 0; right: 0; display: flex; justify-content: center; gap: 6px; }
  header span { display: flex; align-items: center; gap: 4px; min-width: 62px; justify-content: center; padding: 3px 8px 6px; border: 2px solid var(--path); border-top: 0; border-radius: 0 0 14px 14px; background: #130d14ee; font: 700 19px/26px var(--font-display); color: #f6e3b4; }
  header img { width: 26px; height: 26px; object-fit: contain; filter: brightness(0) invert(.92); }
  .modes { position: absolute; right: -8px; top: 74px; display: grid; gap: 8px; }
  button { display: grid; place-items: center; width: 42px; height: 46px; padding: 0 0 0 4px; border: 2px solid #e6cd8c; border-right: 0; border-radius: 4px; background: #171016; color: var(--mode); clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 9px 50%); }
  button[aria-pressed='true'] { width: 54px; margin-left: -12px; background: var(--mode); color: #160e0c; }
  h4 { position: absolute; left: 26px; right: 26px; top: 272px; height: 40px; overflow: hidden; white-space: nowrap; text-align: center; font: 700 26px/40px var(--font-display); color: #ffe8b5; text-shadow: 0 2px 6px #000; border-bottom: 2px solid #e6cd8c66; }
  .text { position: absolute; left: 30px; right: 30px; top: 322px; height: 150px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 8px; text-align: center; }
  p { margin: 0; font-size: 25px; line-height: 30px; }
  .long { gap: 4px; }
  .long p { font-size: 21px; line-height: 24px; }
  .long li { width: 40px; height: 40px; }
  .none { font-style: italic; color: var(--muted); }
  ul { display: flex; gap: 12px; margin: 0; padding: 0; list-style: none; }
  li { display: grid; place-items: center; width: 50px; height: 50px; border: 2px solid #e6cd8c; border-radius: 50%; background: radial-gradient(#2c5574, #101c28); color: #e2f3ff; }
  .cost { position: absolute; left: -16px; top: -16px; }
</style>
