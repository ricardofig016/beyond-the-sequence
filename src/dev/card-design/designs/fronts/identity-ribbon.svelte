<script lang="ts" module>
  export const meta = {
    title: 'Ribbon and pendulum',
    kind: 'front' as const,
    note: 'Pathways are a bookmark ribbon with one crest each; the crest outline grows with Sequence. Cost is a topaz spirit pendulum. Gilt edge means upgraded.',
  };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import Cost from '../../parts/identity/identity-Cost.svelte';
  import Crest from '../../parts/identity/identity-Crest.svelte';
  import { bands, colorsOf } from '../../parts/palette.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const effect = $derived(card.challenges[challenge]);
  const tint = $derived(challengeInfo[challenge].tint);
  const outline = 'M20 4L120 8L250 2L344 6L356 20L352 180L358 330L354 488L340 500L212 496L96 502L16 498L4 484L8 320L2 170L6 18Z';
</script>

<article class:dim={!effect} class:upgraded={card.upgraded} style:--tint={tint} style:--cloth={bands(colorsOf(card), 90)}>
  <div class="body" style:clip-path="path('{outline}')">
    <div class="art"><Artwork {card} focus="60% 35%" /></div>
  </div>
  <svg class="edge" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <path d={outline} stroke="#120c08" stroke-width={card.upgraded ? 11 : 6} />
    <path d={outline} stroke={card.upgraded ? '#ffd56a' : '#6d6257'} stroke-width={card.upgraded ? 6 : 2} />
  </svg>

  <div class="slip" data-fit>
    {#if effect}
      {#if effect.methods.length}
        <ul>
          {#each effect.methods as method (method)}
            {@const info = methodInfo[method]}
            <li title={info.label}><info.icon size={26} aria-label={info.label} /></li>
          {/each}
        </ul>
      {/if}
      {#if effect.text}<p>{effect.text}</p>{/if}
    {:else}
      {@const Icon = challengeInfo[challenge].icon}
      <span class="none"><Icon size={56} aria-label="No use in {challengeInfo[challenge].label.toLowerCase()}" /></span>
    {/if}
  </div>

  {#if card.pathways.length}
    <div class="ribbon" class:foreign={card.foreign}>
      <div></div>
      {#if card.foreign}<svg class="pin" viewBox="0 0 90 30" aria-label="Foreign pathway"><path d="M8 20L76 6C90 8 86 24 72 22L20 20C4 26 0 8 14 8L66 18" /></svg>{/if}
    </div>
    <ul class="crests">
      {#each card.pathways as pathway (pathway.id)}
        <li title="{pathway.name}, Sequence {pathway.sequence}"><Crest {pathway} size={66} /></li>
      {/each}
    </ul>
  {/if}

  <div class="name" class:long={card.name.length > 14}><h4 data-fit>{card.name}</h4></div>

  <div class="modes" role="group" aria-label="Challenge">
    {#each challengeTypes as type (type)}
      {@const Icon = challengeInfo[type].icon}
      <button style:--mode={challengeInfo[type].tint} class:off={!card.challenges[type]} aria-pressed={challenge === type}
        title={challengeInfo[type].label} aria-label={challengeInfo[type].label} onclick={() => onchallenge(type)}><Icon size={24} /></button>
    {/each}
  </div>

  <div class="cost"><Cost {card} size={88} /></div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; }
  .body, .edge { position: absolute; inset: 0; }
  .edge { overflow: visible; pointer-events: none; }
  .body { background: repeating-linear-gradient(28deg, transparent 0 4px, rgb(255 255 255 / .025) 4px 6px), #231d1f; }
  .art { position: absolute; left: 0; top: 0; width: 360px; height: 344px; overflow: hidden; background: radial-gradient(circle at 60% 40%, #4a3b46, #0e0a0e 78%); }
  .dim .art { filter: grayscale(.9) brightness(.6); }

  .slip { position: absolute; left: 14px; top: 332px; width: 332px; height: 160px; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
    padding: 16px 14px 6px; box-sizing: border-box; text-align: center; color: #22160e;
    background: linear-gradient(color-mix(in srgb, var(--tint) 46%, transparent), color-mix(in srgb, var(--tint) 14%, transparent)), #e7d8b4;
    clip-path: polygon(0 7%, 9% 3%, 22% 8%, 39% 2%, 55% 6%, 71% 1%, 86% 7%, 100% 3%, 99% 96%, 92% 100%, 60% 98%, 30% 100%, 2% 97%); }
  .dim .slip { background: #7d756a; }
  p { margin: 0; font-size: 22px; line-height: 24px; font-weight: 600; }
  ul { margin: 0; padding: 0; list-style: none; }
  .slip ul { display: flex; gap: 12px; }
  .slip li { display: grid; place-items: center; width: 40px; height: 32px; border: 2px solid #22160e; border-radius: 50% 46% 52% 44%; background: rgb(255 250 230 / .45); }
  .none { color: #3b342d; opacity: .55; position: relative; }
  .none::after { content: ''; position: absolute; left: -4px; top: 27px; width: 66px; height: 5px; background: currentColor; rotate: -40deg; }

  .ribbon { position: absolute; left: 18px; top: -10px; width: 66px; height: 358px; filter: drop-shadow(3px 3px 3px rgb(0 0 0 / .6)); }
  .ribbon > div { width: 100%; height: 100%; background: linear-gradient(90deg, rgb(0 0 0 / .35), transparent 22% 78%, rgb(0 0 0 / .4)), var(--cloth);
    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 93%, 0 100%); }
  .ribbon::before { content: ''; position: absolute; z-index: 1; left: 3px; right: 3px; top: 0; bottom: 28px; border-inline: 2px dashed #f3e3b4; opacity: .65; }
  .ribbon.foreign { rotate: -3.5deg; }
  .pin { position: absolute; z-index: 2; left: -12px; top: 118px; width: 90px; height: 30px; rotate: -12deg; fill: none; stroke: #e8c878; stroke-width: 4; stroke-linecap: round; }
  .crests { position: absolute; left: 18px; top: 126px; display: grid; justify-items: center; width: 66px; gap: 6px; }
  .crests li { height: 66px; filter: drop-shadow(0 3px 3px rgb(0 0 0 / .7)); }

  .name { position: absolute; left: 92px; top: 294px; width: 266px; height: 46px; box-sizing: border-box; background: #171013; border: 2px solid #b89b61; rotate: -1.6deg; box-shadow: 0 5px 8px rgb(0 0 0 / .5);
    clip-path: polygon(0 0, 100% 0, calc(100% - 12px) 50%, 100% 100%, 0 100%, 8px 50%); }
  h4 { margin: 0; height: 42px; padding: 0 16px; overflow: hidden; white-space: nowrap; text-align: center; font: 700 24px/42px var(--font-display); color: #f7e9c4; }
  .long h4 { font-size: 17px; line-height: 20px; white-space: normal; text-wrap: balance; padding: 1px 16px; box-sizing: border-box; }
  .upgraded h4 { color: #ffd56a; }

  .modes { position: absolute; left: 344px; top: 76px; display: grid; gap: 6px; }
  button { display: flex; align-items: center; justify-content: flex-end; width: 34px; height: 52px; padding: 0 4px 0 0; border: 2px solid #120c08; border-left: 0; border-radius: 0 14px 14px 0;
    background: color-mix(in srgb, var(--mode) 30%, #1c1517); color: color-mix(in srgb, var(--mode) 60%, white); box-shadow: 2px 3px 5px rgb(0 0 0 / .5); }
  button[aria-pressed='true'] { width: 46px; background: var(--mode); color: #180f0b; }
  button.off { opacity: 1; filter: grayscale(1) brightness(.6); }

  .cost { position: absolute; left: 7px; top: -14px; filter: drop-shadow(0 5px 4px rgb(0 0 0 / .65)); }
</style>
