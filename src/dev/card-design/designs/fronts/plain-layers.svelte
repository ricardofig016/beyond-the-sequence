<script lang="ts" module>
  export const meta = {
    title: 'Strata', group: 'Layers and ornament',
    kind: 'front' as const,
  };
</script>

<script lang="ts">
  import { challengeInfo } from '../../../../ui/challenges.ts';
  import AbsentMark from '../../../../ui/card/AbsentMark.svelte';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import Flame from '../../../../ui/card/SpiritFlame.svelte';
  import { grain } from '../../../../ui/card/grain.ts';
  import Token from '../../../../ui/card/MethodToken.svelte';
  import { GENERIC } from '../../parts/palette.ts';
  import PrayerBeads from '../../../../ui/card/ChallengeBeads.svelte';
  import Crest from '../tiers/crest-tracery.svelte';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const methods = $derived(effect?.methods ?? []);
  const pathway = $derived(card.pathways[0]);
  const size = $derived(card.name.length > 14 ? 23 : card.name.length > 11 ? 27 : 33);
  const length = $derived(effect?.text.length ?? 0);

  // Straight cuts, none of them square to the card.
  const field = 'M0 0H176L112 504H0Z';
  const under = 'M42 30L332 8L340 270L54 294Z';
  const sheet = 'M15 300L344 291L332 482L212 491L22 477Z';
  const back = 'M34 288L357 306L342 498L40 462Z';
  const slab = 'M-9 266L304 251L292 310L-9 314Z';
  const star = 'M262 318L338 450H186ZM262 494L186 362H338Z';
</script>

<article class:upgraded={card.upgraded} class:unaffordable={!card.affordable} style:--path={pathway?.color ?? GENERIC}>
  <svg class="layer body" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <pattern id="{uid}-grain" width="192" height="192" patternUnits="userSpaceOnUse"><image href={grain} width="192" height="192" /></pattern>
      <clipPath id="{uid}-card"><rect width="360" height="504" rx="12" /></clipPath>
    </defs>
    <rect width="360" height="504" rx="12" class="ground" />
    <g clip-path="url(#{uid}-card)">
      <path d={field} class="field" />
      <path d="M176 0H194L130 504H112Z" class="accent" opacity=".55" />
      <path d="M232 0H360V150Z" class="deep" />
      <path d="M0 74L150 46L120 118L0 150Z" class="deep" />
      <rect width="360" height="504" fill="url(#{uid}-grain)" />
    </g>
    <path d={under} class="scrap" />
    <path d={under} fill="url(#{uid}-grain)" />
  </svg>

  <div class="art"><i></i><Artwork {card} /></div>

  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <clipPath id="{uid}-sheet"><path d={sheet} /></clipPath>
      <radialGradient id="{uid}-blot">
        <stop offset="0" stop-color="#8a4a20" stop-opacity=".08" />
        <stop offset=".72" stop-color="#8a4a20" stop-opacity=".17" />
        <stop offset=".88" stop-color="#6b2f12" stop-opacity=".3" />
        <stop offset="1" stop-color="#6b2f12" stop-opacity="0" />
      </radialGradient>
    </defs>
    <!-- Flat shapes that break the window's edge. -->
    <circle cx="70" cy="214" r="66" class="accent" opacity=".9" />
    <circle cx="70" cy="214" r="66" fill="url(#{uid}-grain)" />
    <circle cx="58" cy="206" r="50" fill="none" class="line" stroke-width="1.5" />
    <!-- A corner bracket printed out of register with the window. -->
    <path d="M250 8H353V128" fill="none" class="line" stroke-width="3" />
    <path d={back} class="accent" />
    <path d={back} fill="url(#{uid}-grain)" />
    <path d={sheet} fill="#000" opacity=".4" transform="translate(-3 5)" />
    <path d={sheet} class="paper" />
    <g clip-path="url(#{uid}-sheet)">
      <ellipse cx="52" cy="462" rx="86" ry="64" fill="url(#{uid}-blot)" />
      <ellipse cx="318" cy="330" rx="62" ry="52" fill="url(#{uid}-blot)" />
      <circle cx="168" cy="488" r="36" fill="url(#{uid}-blot)" />
      {#if effect}<path d={sheet} fill={challengeInfo[challenge].tint} opacity=".17" />{/if}
      <g fill="none" class="star" stroke-width="2.5">
        <circle cx="262" cy="406" r="88" /><circle cx="262" cy="406" r="99" stroke-width="1" /><path d={star} />
      </g>
      <rect y="280" width="360" height="224" fill="url(#{uid}-grain)" />
    </g>
    <path d={slab} fill="#000" opacity=".45" transform="translate(4 7)" />
    <path d="M-9 300L318 286L312 322L-9 326Z" class="accent" />
    <path d={slab} fill="#1d1318" />
    <path d={slab} fill="url(#{uid}-grain)" />
    <path d="M-2 273L293 259" class="line" stroke-width="1.5" />
    <rect class="edge" x="1.5" y="1.5" width="357" height="501" rx="11" />
    <rect class="trim" x="5" y="5" width="350" height="494" rx="8" />
  </svg>

  <h4 data-fit class:generic={!pathway} class:two={card.name.length > 20} style:font-size="{size}px">{card.name}</h4>

  {#if pathway}
    <div class="crest" title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}"><Crest {pathway} size={72} /></div>
  {/if}

  <div class="text" class:long={length > 60} class:longest={length > 95} data-fit>
    {#if effect}
      {#if effect.text}<p>{effect.text}</p>{/if}
    {:else}
      <AbsentMark {challenge} size={60} />
    {/if}
  </div>

  {#if methods.length}
    <div class="methods" class:alone={!effect?.text}>
      {#each methods as method (method)}<Token {method} look="stone" />{/each}
    </div>
  {/if}

  <div class="drops"><PrayerBeads {card} {challenge} {onchallenge} /></div>

  <div class="cost">
    <Flame {card} tone="pathway" />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article {
    --field: color-mix(in oklab, var(--path) 60%, #3c2029);
    --accent: color-mix(in oklab, var(--path) 58%, #c49a70);
    --line: color-mix(in oklab, var(--path) 30%, #ecd7a8);
    position: relative; width: 360px; height: 504px; color: #27170c; text-shadow: none;
  }
  .layer { position: absolute; inset: 0; width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .body { filter: drop-shadow(0 5px 5px #0008); }
  .upgraded .body { filter: drop-shadow(0 0 9px #f2bd45); }
  .ground { fill: color-mix(in oklab, var(--path) 16%, #24181d); }
  .field { fill: var(--field); }
  .deep { fill: color-mix(in oklab, var(--field) 55%, #140c11); }
  .accent { fill: var(--accent); }
  .line { stroke: var(--line); }
  .scrap { fill: color-mix(in oklab, var(--path) 14%, #cdb48a); }
  .paper { fill: color-mix(in oklab, var(--path) 8%, #ead9b4); }
  .star { stroke: color-mix(in oklab, var(--path) 45%, #5a2c1a); opacity: .2; }
  .edge { fill: none; stroke: #130b0e; stroke-width: 3; }
  .trim { fill: none; stroke: color-mix(in oklab, var(--path) 25%, #b89c70); stroke-width: 1.5; }
  .upgraded .trim { stroke: #ffd25f; stroke-width: 4; }
  .art { position: absolute; left: 88px; top: 20px; width: 258px; clip-path: polygon(0 5%, 100% 0, 100% 100%, 9% 100%); height: 260px; overflow: hidden; background: #171016; }
  /* A flat disc off the middle of the window, behind the drawing or showing round a cutout. */
  .art i { position: absolute; left: 50px; top: 12px; width: 204px; height: 204px; border-radius: 50%; background: var(--field); box-shadow: -18px 16px 0 -1px color-mix(in oklab, var(--accent) 35%, transparent); }
  .art :global(svg), .art :global(img) { position: absolute; inset: 0; width: 258px; height: 238px; color: #ffe3ad; }
  .art :global(img) { height: 260px; }
  h4 { position: absolute; left: 18px; top: 261px; width: 254px; height: 46px; margin: 0; overflow: hidden; white-space: nowrap; font-family: var(--font-display); font-weight: 700; line-height: 46px; color: #fbebc4; rotate: -2.4deg; }
  h4.generic { width: 274px; }
  h4.two { line-height: 22px; white-space: normal; height: 44px; }
  .upgraded h4 { color: #ffd66b; }
  .crest { position: absolute; left: 281px; top: 240px; filter: drop-shadow(-2px 4px 3px #0009); }
  .text { position: absolute; left: 36px; top: 328px; width: 292px; height: 124px; overflow: hidden; display: grid; grid-template-columns: 100%; align-content: center; justify-items: center; text-align: center; }
  p { margin: 0; font: 600 25px/29px Georgia, serif; }
  .long p { font-size: 22px; line-height: 26px; }
  .longest p { font-size: 20px; line-height: 23px; }
  .methods { position: absolute; left: 14px; top: 116px; display: grid; justify-items: center; gap: 7px; width: 44px; }
  .methods :global(span:nth-child(even)) { translate: 8px 0; }
  .methods.alone { left: 36px; top: 344px; width: 292px; display: flex; justify-content: center; gap: 26px; scale: 1.3; }
  .methods.alone :global(span) { translate: none; }
  .drops { position: absolute; left: 136px; top: 452px; width: 216px; height: 54px; }
  .cost { position: absolute; left: -15px; top: -16px; }
  s { position: absolute; right: -6px; bottom: 6px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #ecdfbd; border: 2px solid #1d120c; font: 700 19px/1 var(--font-display); text-decoration-thickness: 3px; }
</style>
