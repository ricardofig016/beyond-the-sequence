<script lang="ts" module>
  export const meta = { title: 'Card of Blasphemy', group: 'Occult and ritual', kind: 'front' as const };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import AbsentMark from '../../../../ui/card/AbsentMark.svelte';
  import Marker from '../../parts/arcana/Marker.svelte';
  import Cost from '../../parts/Cost.svelte';
  import { grain } from '../../../../ui/card/grain.ts';
  import Token from '../../../../ui/card/MethodToken.svelte';
  import PrayerBeads from '../../../../ui/card/ChallengeBeads.svelte';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const methods = $derived(card.challenges[challenge]?.methods ?? []);
  const size = $derived(card.name.length > 18 ? 20 : card.name.length > 13 ? 26 : 30);

  // Both the plate and the drum go the short way round.
  let previous = -1;
  let count = 0;
  const turns = $derived.by(() => {
    const at = challengeTypes.indexOf(challenge);
    if (previous < 0) count = at;
    else {
      const delta = (at - previous + 3) % 3;
      count += delta === 2 ? -1 : delta;
    }
    previous = at;
    return count;
  });

  const edge = 'M24 6H336Q336 24 354 24V480Q336 480 336 498H24Q24 480 6 480V24Q24 24 24 6Z';
</script>

<article class:upgraded={card.upgraded} class:unaffordable={!card.affordable}>
  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true">
    <path d={edge} fill="#000" opacity=".4" transform="translate(3 5)" />
    <path d={edge} fill="#e6d6ac" stroke="#160d09" stroke-width="10" />
    <path d={edge} fill="none" stroke={card.upgraded ? '#f0bd45' : '#b99a62'} stroke-width={card.upgraded ? 6 : 3} />
  </svg>
  <div class="grain" style:background-image="url({grain})"></div>
  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <g stroke="#6b3b22" stroke-width="2" opacity=".18">
      <circle cx="180" cy="366" r="82" /><circle cx="180" cy="366" r="72" /><path d="M180 294L242 402H118ZM180 438L118 330H242Z" />
    </g>
    <path d="M18 34V470M342 34V470" stroke="#8a6a35" stroke-width="1.5" />
    {#if card.foreign}
      <g fill="#35262c" stroke="#e9e1cf" stroke-width="2.5" stroke-linejoin="round">
        {#each [130, 190, 330, 390, 450] as y (y)}<path d="M8 {y - 14}L-12 {y}L8 {y + 14}ZM352 {y - 14}L372 {y}L352 {y + 14}Z" />{/each}
      </g>
    {/if}
  </svg>

  <div class="stage">
    <!-- The plate turns over once: the gray fog's crimson star is on its back. -->
    <div class="plate" style:transform="rotateY({turns * 360}deg)">
      <div class="face picture">
        <div class="art"><Artwork {card} /></div>
      </div>
      <div class="face back" aria-hidden="true">
        <svg viewBox="-110 -100 220 200">
          <g fill="none" stroke="#c9a764" stroke-width="2"><circle r="72" /><circle r="62" /><path d="M-100 40Q-50 10 0 40T100 34M-100 62Q-50 34 0 62T100 56" opacity=".5" /></g>
          <path d="M0 -58L13 -17L54 -20L20 6L34 48L0 22L-34 48L-20 6L-54 -20L-13 -17Z" fill="#9c2734" stroke="#f0d9a0" stroke-width="2.5" stroke-linejoin="round" />
        </svg>
      </div>
    </div>
  </div>

  <h4 data-fit class:two={card.name.length > 18} style:font-size="{size}px">{card.name}</h4>

  <div class="window">
    <div class="drum" style:transform="translateZ(-44px) rotateX({turns * 120}deg)">
      {#each challengeTypes as type, i (type)}
        {@const effect = card.challenges[type]}
        <div class="side" class:on={type === challenge} aria-hidden={type !== challenge} style:transform="rotateX({i * -120}deg) translateZ(44px)">
          <i style:background={challengeInfo[type].tint}></i>
          <div class="text" class:long={(effect?.text.length ?? 0) > 60} class:beside={effect?.methods.length} data-fit>
            {#if !effect}
              <AbsentMark challenge={type} size={56} />
            {:else if effect.text}
              <p>{effect.text}</p>
            {:else}
              <p class="rite">{effect.methods.map((method) => methodInfo[method].label).join(' and ')}</p>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </div>

  <div class="marker"><Marker pathway={card.pathways[0]} /></div>

  {#if methods.length}
    <div class="amulets">{#each methods as method (method)}<Token {method} look="amulet" />{/each}</div>
  {/if}

  <div class="beads"><PrayerBeads {card} {challenge} {onchallenge} /></div>

  {#if card.foreign}<b class="foreign">Foreign</b>{/if}

  <div class="cost">
    <Cost {card} variant="cogitation" size={88} />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #27170c; text-shadow: none; }
  .layer { position: absolute; inset: 0; width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .grain { position: absolute; inset: 12px; }
  .stage { position: absolute; left: 30px; top: 22px; width: 288px; height: 232px; perspective: 900px; }
  .plate { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform .65s cubic-bezier(.4, .1, .25, 1.08); }
  .face { position: absolute; inset: 0; overflow: hidden; backface-visibility: hidden; border: 4px solid #160d09; background: radial-gradient(circle at 50% 58%, #62404a, #171018 76%); clip-path: polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px); }
  .face::after { content: ''; position: absolute; inset: 5px; border: 2px solid #c9a764; pointer-events: none; }
  .back { transform: rotateY(180deg); }
  .back svg { width: 100%; height: 100%; }
  .art { position: absolute; inset: 16px 30px; color: #ffe3ad; }
  .art :global(svg), .art :global(img) { width: 100%; height: 100%; }
  .unaffordable .stage { filter: grayscale(1) brightness(.65); }
  h4 { position: absolute; left: 30px; top: 252px; width: 300px; height: 46px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font: 700 30px/46px var(--font-display); color: #ffebbd; background: #23151a; box-shadow: inset 0 0 0 2px #23151a, inset 0 0 0 4px #c9a764; rotate: -1.6deg; }
  h4.two { white-space: normal; line-height: 20px; height: 40px; padding: 3px 14px; width: 272px; }
  .window { position: absolute; left: 30px; top: 306px; width: 300px; height: 134px; perspective: 700px; }
  .drum { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform .55s cubic-bezier(.45, .1, .3, 1.15); }
  .side { position: absolute; inset: 0; backface-visibility: hidden; background: #efe1ba; opacity: 0; transition: opacity .4s; }
  .side.on { opacity: 1; }
  .side i { position: absolute; left: 40px; right: 40px; top: 0; height: 4px; }
  .text { position: absolute; left: 6px; top: 7px; width: 288px; height: 124px; overflow: hidden; display: grid; place-items: center; text-align: center; }
  .text.beside { width: 252px; }
  p { margin: 0; font: 600 25px/29px Georgia, serif; }
  .long p { font-size: 21px; line-height: 24px; }
  .rite { font-style: italic; }
  .marker { position: absolute; left: 290px; top: -4px; }
  .amulets { position: absolute; left: 301px; top: 302px; display: grid; gap: 4px; justify-items: center; width: 44px; }
  .amulets::before { content: ''; position: absolute; left: 21px; top: -20px; bottom: 16px; width: 3px; background: #8a6a35; z-index: -1; }
  .amulets :global(span:nth-child(2)) { translate: 8px 0; }
  .beads { position: absolute; left: 66px; top: 444px; width: 228px; height: 54px; }
  .foreign { position: absolute; left: 6px; top: 218px; width: 100px; font: 700 15px/24px var(--font-display); letter-spacing: .1em; text-transform: uppercase; text-align: center; background: #35262c; color: #f4ecd9; border: 3px solid #e9e1cf; rotate: -8deg; }
  .cost { position: absolute; left: -16px; top: -14px; }
  s { position: absolute; right: -4px; bottom: 0; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #ecdfbd; border: 2px solid #1d120c; font: 700 19px/1 var(--font-display); text-decoration-thickness: 3px; }
  @media (prefers-reduced-motion: reduce) { .plate, .drum, .side { transition: none; } }
</style>
