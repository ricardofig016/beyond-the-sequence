<script lang="ts" module>
  export const meta = { title: 'Votive', group: 'Reliquary', kind: 'front' as const };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import AbsentMark from '../../../../ui/card/AbsentMark.svelte';
  import Flame from '../../../../ui/card/SpiritFlame.svelte';
  import { grain } from '../../../../ui/card/grain.ts';
  import Token from '../../../../ui/card/MethodToken.svelte';
  import { GENERIC } from '../../parts/palette.ts';
  import Keystone from '../../parts/reliquary/Keystone.svelte';
  import { roll } from '../../parts/reliquary/motion.ts';
  import { silhouette } from '../../parts/reliquary/shape.ts';
  import PrayerBeads from '../../../../ui/card/ChallengeBeads.svelte';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const pathway = $derived(card.pathways[0]);
  const effect = $derived(card.challenges[challenge]);
  const methods = $derived(effect?.methods ?? []);
  const text = $derived(effect?.text ?? '');
  const two = $derived(card.name.length > 17);

  // The window keeps Reliquary's arch, widened; the paper keeps its stepped foot.
  const window_ = 'M22 252V88C22 46 98 30 180 18C262 30 338 46 338 88V252Z';
  const paper = 'M22 314H338L346 326V424L328 446L314 474L224 478L180 488L136 478L46 474L32 446L14 424V326Z';
  const star = 'M180 344L232 434H128ZM180 464L128 374H232Z';
  // The pages roll the short way round, and the rays turn with them.
  let previous = -1;
  let turns = 0;
  const turn = $derived.by(() => {
    const at = challengeTypes.indexOf(challenge);
    const count = challengeTypes.length;
    let by = 0;
    if (previous >= 0) by = ((at - previous + count + 1) % count) - 1;
    previous = at;
    turns += by;
    return { turns, from: by < 0 ? -1 : 1 };
  });
</script>

<article class:upgraded={card.upgraded} style:--way={pathway?.color ?? GENERIC} style:--tint={challengeInfo[challenge].tint}>
  <svg class="layer body" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <linearGradient id="{uid}-enamel" x1="0" y1="0" x2=".35" y2="1">
        <stop offset="0" class="top" /><stop offset=".55" class="middle" /><stop offset="1" class="foot" />
      </linearGradient>
      <pattern id="{uid}-grain" width="192" height="192" patternUnits="userSpaceOnUse"><image href={grain} width="192" height="192" /></pattern>
    </defs>
    <path d={silhouette} fill="url(#{uid}-enamel)" />
    <path d={silhouette} fill="url(#{uid}-grain)" />
  </svg>

  <div class="art" class:absent={!effect} style:clip-path="path('{window_}')">
    <span class="rays" style:rotate="{turn.turns * 40}deg"></span>
    <div class:placeholder={!card.art}><Artwork {card} focus="50% 30%" /></div>
  </div>

  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <defs>
      <pattern id="{uid}-paper" width="192" height="192" patternUnits="userSpaceOnUse"><image href={grain} width="192" height="192" /></pattern>
    </defs>
    <path d={window_} stroke="#140c0e" stroke-width="7" />
    <path d={window_} class="inlay" stroke-width="2.5" />
    <path d="M30 252V92C30 56 100 40 180 28C260 40 330 56 330 92V252" class="inlay" stroke-width="1" opacity=".55" />
    <path d={paper} fill="#000" opacity=".4" transform="translate(0 4)" />
    <path d={paper} class="paper" />
    <path d={paper} fill="url(#{uid}-paper)" />
    <g class="star" stroke-width="2"><circle cx="180" cy="404" r="62" /><circle cx="180" cy="404" r="70" stroke-width="1" /><path d={star} /></g>
    <path d={paper} stroke="#140c0e" stroke-width="2.5" />
    <!-- Engraved rules under the name. -->
    <path class="inlay" stroke-width="1.5" d="M26 304H64M296 304H334" />
    <path d={silhouette} stroke="#130c0e" stroke-width="4" />
    <path class="rim" d={silhouette} transform="translate(7 7) scale(.961 .972)" />
  </svg>

  <h4 data-fit class:two style:font-size="{two ? 22 : Math.min(33, 430 / card.name.length)}px">{card.name}</h4>

  <div class="beads"><PrayerBeads {card} {challenge} {onchallenge} /></div>

  <div class="pages">
    {#key challenge}
      <div class="text" class:long={text.length > 55} class:longest={text.length > 95} data-fit in:roll={{ from: turn.from }} out:roll={{ from: -turn.from }}>
        {#if text}
          <p>{text}</p>
        {:else if methods.length}
          <div class="alone">{#each methods as method (method)}<Token {method} look="amulet" />{/each}</div>
        {:else}
          <AbsentMark {challenge} size={56} />
        {/if}
      </div>
    {/key}
  </div>

  {#if methods.length && text}
    <div class="methods">{#each methods as method (method)}<Token {method} look="amulet" />{/each}</div>
  {/if}

  <div class="cost">
    <Flame {card} tone="pathway" />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
  <div class="keystone"><Keystone {pathway} /></div>
</article>

<style>
  article { --lit: color-mix(in oklab, var(--way) 42%, #f6e6bd); position: relative; width: 360px; height: 504px; }
  .layer { position: absolute; inset: 0; width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .body { filter: drop-shadow(0 5px 5px #0008); }
  .upgraded .body { filter: drop-shadow(0 0 10px #f2bd45); }
  .top { stop-color: color-mix(in oklab, var(--way) 74%, #6d5038); }
  .middle { stop-color: color-mix(in oklab, var(--way) 46%, #2a1a1f); }
  .foot { stop-color: color-mix(in oklab, var(--way) 26%, #140d12); }
  .rays { position: absolute; left: -140px; top: -180px; width: 640px; height: 640px; border-radius: 50%; background: repeating-conic-gradient(#ffffff12 0 4deg, transparent 4deg 12deg); transition: rotate .6s cubic-bezier(.3, 1.3, .5, 1); }
  .art { position: absolute; inset: 0; overflow: hidden; background:
    radial-gradient(circle at 180px 140px, color-mix(in oklab, var(--way) 62%, #2b1c28), #100a12 62%); }
  .art > div { position: absolute; left: 22px; top: 18px; width: 316px; height: 234px; }
  .art > div.placeholder { left: 66px; top: 48px; width: 228px; height: 186px; color: #ffe3ad; }
  .art.absent > div { filter: saturate(.3) brightness(.65); }
  .inlay { fill: none; stroke: var(--lit); }
  .rim { fill: none; stroke: var(--lit); stroke-width: 1.3; opacity: .65; }
  .upgraded .rim { stroke: #ffd25f; stroke-width: 5; opacity: 1; }
  .paper { fill: color-mix(in oklab, var(--tint) 19%, #ecdcb6); transition: fill .2s; }
  .star { fill: none; stroke: color-mix(in oklab, var(--way) 45%, #5a2c1a); opacity: .17; }
  h4 { position: absolute; left: 22px; top: 254px; width: 316px; height: 44px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font-family: var(--font-display); font-weight: 700; line-height: 44px; letter-spacing: .02em; color: #fff1d0; text-shadow: 0 2px 2px #000, 0 0 10px #000a; }
  h4.two { top: 248px; line-height: 22px; white-space: normal; }
  .beads { position: absolute; left: 72px; top: 290px; width: 216px; height: 54px; }
  .pages { position: absolute; left: 30px; top: 345px; width: 300px; height: 101px; }
  .text { position: absolute; inset: 0; overflow: hidden; display: grid; grid-template-columns: 100%; align-content: center; justify-items: center; text-align: center; color: #24150d; }
  p { margin: 0; font: 600 27px/31px var(--font-body); text-wrap: balance; }
  .long p { font-size: 23px; line-height: 25px; }
  .longest p { font-size: 21px; line-height: 24px; }
  .alone { display: flex; gap: 22px; scale: 1.35; }
  .methods { position: absolute; right: -8px; top: 110px; display: grid; gap: 8px; }
  .cost { position: absolute; left: -18px; top: -18px; }
  s { position: absolute; right: -6px; bottom: 4px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #ecdfbd; border: 2px solid #1d120c; color: #24150d; font: 700 19px/1 var(--font-display); text-decoration-thickness: 3px; }
  .keystone { position: absolute; left: 149px; top: 460px; filter: drop-shadow(0 4px 3px #0009); }
  @media (prefers-reduced-motion: reduce) { .rays, .paper { transition: none; } }
</style>
