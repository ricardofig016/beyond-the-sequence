<script lang="ts" module>
  export const meta = { title: 'Nocturne', group: 'Reliquary', kind: 'front' as const };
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
  import { bloom, linger } from '../../parts/reliquary/motion.ts';
  import { silhouette } from '../../parts/reliquary/shape.ts';
  import WaxDrops from '../../parts/selectors/WaxDrops.svelte';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const pathway = $derived(card.pathways[0]);
  const effect = $derived(card.challenges[challenge]);
  const methods = $derived(effect?.methods ?? []);
  const text = $derived(effect?.text ?? '');
  const two = $derived(card.name.length > 16);

  // The painting runs to an inner copy of the silhouette, so any rectangular artwork fills it.
  const inner = 'M36 18H324L334 31L344 41V424L329 443L313 474L222 478L180 489L138 478L47 474L31 443L16 424V41L26 31Z';
  // The paper's head is a low pointed arch.
  const paper = 'M16 340Q100 334 180 312Q260 334 344 340V424L329 443L313 474L222 478L180 489L138 478L47 474L31 443L16 424Z';
  // Inside the paper's rule, so the running wax never covers it.
  const page = 'M18 343Q100 337 180 315Q260 337 342 343V423L328 442L312 472L222 476L180 487L138 476L48 472L32 442L18 423Z';
  // The centre of the drop that was chosen.
  const origin = $derived({ x: 111 + challengeTypes.indexOf(challenge) * 69, y: 328 });
</script>

<article class:upgraded={card.upgraded} style:--way={pathway?.color ?? GENERIC} style:--tint={challengeInfo[challenge].tint}>
  <div class="shadow"><div class="shell" style:clip-path="path('{silhouette}')"></div></div>

  <div class="art" class:absent={!effect} style:clip-path="path('{inner}')">
    <div class:placeholder={!card.art}><Artwork {card} focus="50% 25%" /></div>
    <span></span>
  </div>

  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <defs>
      <pattern id="{uid}-grain" width="192" height="192" patternUnits="userSpaceOnUse"><image href={grain} width="192" height="192" /></pattern>
    </defs>
    <path d={paper} class="paper" />
    <path d={paper} fill="url(#{uid}-grain)" />
    <path d="M16 340Q100 334 180 312Q260 334 344 340" class="inlay" stroke-width="4" />
    <path d="M16 348Q100 342 180 320Q260 342 344 348" class="thread" stroke-width="1.2" />
    <g class="star" stroke-width="2"><circle cx="180" cy="406" r="60" /><path d="M180 346L232 436H128ZM180 466L128 376H232Z" /></g>
    <path d="{silhouette}{inner}" fill-rule="evenodd" fill="url(#{uid}-grain)" />
    <path d={inner} stroke="#130c0e" stroke-width="3" />
    <path d={inner} class="inlay" stroke-width="1.2" transform="translate(5 5) scale(.972 .98)" opacity=".55" />
    <path d={silhouette} stroke="#130c0e" stroke-width="4" />
    <path class="rim" d={silhouette} transform="translate(5.5 5.5) scale(.969 .978)" />
    <!-- A diamond set into each side. -->
    <path class="studs" d="M10 236l5 9-5 9-5-9zM350 236l5 9-5 9-5-9z" />
  </svg>

  <h4 data-fit class:two style:font-size="{two ? 24 : Math.min(34, 420 / card.name.length)}px">{card.name}</h4>

  <div class="pages" style:clip-path="path('{page}')">
    {#key challenge}
      <div class="page" style:--tint={challengeInfo[challenge].tint} style:background-image="url({grain})" in:bloom={origin} out:linger>
        <svg viewBox="0 0 360 504" aria-hidden="true" fill="none"><circle cx="180" cy="406" r="60" /><path d="M180 346L232 436H128ZM180 466L128 376H232Z" /></svg>
        <div class="text" class:long={text.length > 55} class:longest={text.length > 95} data-fit>
          {#if text}
            <p>{text}</p>
          {:else if methods.length}
            <div class="alone">{#each methods as method (method)}<Token {method} look="stone" />{/each}</div>
          {:else}
            <AbsentMark {challenge} size={52} />
          {/if}
        </div>
      </div>
    {/key}
  </div>

  <div class="drops"><WaxDrops {card} {challenge} {onchallenge} /></div>

  {#if methods.length && text}
    <div class="methods">{#each methods as method (method)}<Token {method} look="stone" />{/each}</div>
  {/if}

  <div class="cost">
    <Flame {card} tone="pathway" />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
  <div class="keystone"><Keystone {pathway} /></div>
</article>

<style>
  article { --lit: color-mix(in oklab, var(--way) 42%, #f6e6bd); position: relative; width: 360px; height: 504px; }
  .shadow, .shell, .art, .layer { position: absolute; inset: 0; }
  .layer { width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .shadow { filter: drop-shadow(0 5px 5px #0008); }
  .upgraded .shadow { filter: drop-shadow(0 0 10px #f2bd45); }
  /* Lacquer: the pathway's colour deep under a dark glaze, catching light at the shoulder. */
  .shell { background: linear-gradient(155deg, color-mix(in oklab, var(--way) 72%, #8a6a48), color-mix(in oklab, var(--way) 40%, #1b1116) 34%, color-mix(in oklab, var(--way) 20%, #120b10) 70%, color-mix(in oklab, var(--way) 48%, #241519)); }
  .art { overflow: hidden; background:
    repeating-conic-gradient(at 180px 158px, #ffffff0a 0 3deg, transparent 3deg 10deg),
    radial-gradient(circle at 180px 158px, color-mix(in oklab, var(--way) 58%, #2b1c28), #0f0911 60%); }
  .art > div { position: absolute; left: 16px; top: 18px; width: 328px; height: 322px; }
  .art > div.placeholder { left: 66px; top: 58px; width: 228px; height: 200px; color: #ffe3ad; }
  .art.absent > div { filter: saturate(.3) brightness(.65); }
  .art span { position: absolute; left: 0; right: 0; top: 215px; height: 125px; background: linear-gradient(transparent, #100a12e0 70%); }
  .pages, .page, .page > svg { position: absolute; inset: 0; }
  .pages { pointer-events: none; }
  .page { background-color: color-mix(in oklab, var(--tint) 19%, #ecdcb6); }
  .page .text { opacity: var(--words, 1); }
  .page > svg { width: 360px; height: 504px; stroke: color-mix(in oklab, var(--way) 45%, #5a2c1a); stroke-width: 2; opacity: .17; }
  .alone { pointer-events: auto; }
  .paper { fill: color-mix(in oklab, var(--tint) 19%, #ecdcb6); transition: fill .2s; }
  .inlay { fill: none; stroke: var(--lit); }
  .thread { fill: none; stroke: color-mix(in oklab, var(--way) 55%, #4a3020); }
  .rim { fill: none; stroke: var(--lit); stroke-width: 1.3; opacity: .7; }
  .upgraded .rim { stroke: #ffd25f; stroke-width: 5; opacity: 1; }
  .studs { fill: var(--lit); stroke: #1a1014; stroke-width: 1.5; }
  .star { fill: none; stroke: color-mix(in oklab, var(--way) 45%, #5a2c1a); opacity: .17; }
  h4 { position: absolute; left: 26px; top: 248px; width: 308px; height: 50px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font-family: var(--font-display); font-weight: 700; line-height: 50px; color: #fff1d0; text-shadow: 0 2px 3px #000, 0 0 12px #000; }
  h4.two { top: 244px; line-height: 25px; white-space: normal; }
  .drops { position: absolute; left: 77px; top: 300px; width: 206px; height: 56px; }
  .text { position: absolute; left: 30px; top: 353px; width: 300px; height: 94px; overflow: hidden; display: grid; grid-template-columns: 100%; align-content: center; justify-items: center; text-align: center; color: #24150d; }
  p { margin: 0; font: 600 27px/31px var(--font-body); text-wrap: balance; }
  .long p { font-size: 23px; line-height: 24px; }
  .longest p { font-size: 21px; line-height: 23px; }
  .alone { display: flex; gap: 22px; scale: 1.35; }
  .methods { position: absolute; left: -8px; top: 110px; display: grid; gap: 8px; }
  .cost { position: absolute; left: -18px; top: -18px; }
  s { position: absolute; right: -6px; bottom: 4px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #ecdfbd; border: 2px solid #1d120c; color: #24150d; font: 700 19px/1 var(--font-display); text-decoration-thickness: 3px; }
  .keystone { position: absolute; left: 149px; top: 460px; filter: drop-shadow(0 4px 3px #0009); }
  @media (prefers-reduced-motion: reduce) { .paper { transition: none; } }
</style>
