<script lang="ts" module>
  export const meta = {
    title: 'Inlay', group: 'Layers and ornament',
    kind: 'front' as const,
  };
</script>

<script lang="ts">
  import { challengeInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import AbsentMark from '../../../../ui/card/AbsentMark.svelte';
  import Flame from '../../../../ui/card/SpiritFlame.svelte';
  import { grain } from '../../../../ui/card/grain.ts';
  import Token from '../../../../ui/card/MethodToken.svelte';
  import { GENERIC } from '../../parts/palette.ts';
  import Drops from '../../parts/selectors/WaxDrops.svelte';
  import Crest from '../tiers/crest-tracery.svelte';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const pathway = $derived(card.pathways[0]);
  const methods = $derived(effect?.methods ?? []);
  const size = $derived(card.name.length > 18 ? 29 : card.name.length > 8 ? 34 : 42);
  const long = $derived((effect?.text.length ?? 0) > 56);

  // Two deep cuts on one diagonal, two shallow ones on the other.
  const edge = 'M18 3H298L357 62V486L342 501H62L3 442V18Z';
  const keyline = 'M22 10H295L350 65V483L339 494H65L10 439V22Z';
</script>

<article class:upgraded={card.upgraded} class:absent={!effect} style:--path={pathway?.color ?? GENERIC} style:--tint={challengeInfo[challenge].tint}>
  <div class="body" style:clip-path="path('{edge}')">
    <div class="rays"></div>
    <div class="column"></div>
    <div class="grain" style:background-image="url({grain})"></div>
  </div>

  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id="{uid}-metal" x1="0" y1="0" x2="1" y2="1">
        {#if card.upgraded}
          <stop stop-color="#fff0b8" /><stop offset=".5" stop-color="#c08a26" /><stop offset="1" stop-color="#ffe08a" />
        {:else}
          <stop style="stop-color: var(--glow)" /><stop offset=".5" style="stop-color: var(--mid)" /><stop offset="1" style="stop-color: var(--glow)" />
        {/if}
      </linearGradient>
    </defs>
    <path d={edge} stroke="#0c080a" stroke-width="6" />
    <path d={edge} stroke="url(#{uid}-metal)" stroke-width={card.upgraded ? 4.5 : 2.5} />
    <path d={keyline} stroke="url(#{uid}-metal)" stroke-width="1" opacity=".55" />
    <!-- Solid corners answer the two deep cuts. -->
    <path d="M304 5L355 56V30L330 5Z" fill="url(#{uid}-metal)" />
    <path d="M5 448L56 499H30L5 474Z" fill="url(#{uid}-metal)" />
  </svg>

  <div class="window">
    <div class="art"><Artwork {card} /></div>
  </div>
  <svg class="layer ring" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <circle cx="208" cy="138" r="117" stroke="#0c080a" stroke-width="13" />
    <circle cx="208" cy="138" r="117" style="stroke: var(--inlay)" stroke-width="8" />
    <circle cx="208" cy="138" r="123" stroke="url(#{uid}-metal)" stroke-width="2" />
    <circle cx="208" cy="138" r="111" stroke="url(#{uid}-metal)" stroke-width="1.5" />
    <path d="M208 6L215 21L208 36L201 21ZM340 138L325 145L310 138L325 131Z" fill="url(#{uid}-metal)" stroke="#0c080a" stroke-width="2" />
  </svg>

  {#if effect?.text && methods.length}
    <div class="methods">
      {#each methods as method (method)}<Token {method} look="stone" />{/each}
    </div>
  {/if}

  <h4 data-fit style:font-size="{size}px"><span>{card.name}</span></h4>

  <div class="plate" class:long data-fit>
    {#if pathway}<i class="sigil" style:mask-image="url('{pathway.symbol.line}')"></i>{/if}
    {#if effect?.text}
      <p>{effect.text}</p>
    {:else if effect}
      <div class="only">{#each methods as method (method)}<Token {method} look="stone" />{/each}</div>
    {:else}
      <AbsentMark {challenge} size={54} />
    {/if}
  </div>

  {#if pathway}
    <div class="crest" title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}"><Crest {pathway} size={66} /></div>
  {:else}
    <div class="blank" aria-label="Generic" role="img"></div>
  {/if}

  <div class="drops"><Drops {card} {challenge} {onchallenge} /></div>

  <div class="cost">
    <Flame {card} tone="pathway" />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article {
    position: relative; width: 360px; height: 504px; color: #fbf3e2; text-shadow: none;
    /* Every pathway keeps its hue. Lightness is squeezed into a range that stays deep or legible. */
    --night: oklch(from var(--path) calc(.13 + l * .05) min(c, .045) h);
    --deep: oklch(from var(--path) calc(.22 + l * .12) min(c, .095) h);
    --mid: oklch(from var(--path) calc(.34 + l * .28) min(c, .115) h);
    --inlay: oklch(from var(--path) calc(.46 + l * .34) min(c, .125) h);
    --glow: oklch(from var(--path) calc(.76 + l * .16) min(c, .1) h);
    filter: drop-shadow(0 6px 6px #0007);
  }
  .layer { position: absolute; inset: 0; width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .upgraded { filter: drop-shadow(0 0 8px #e9b640) drop-shadow(0 5px 5px #0007); }
  .body { position: absolute; inset: 0; background: linear-gradient(168deg, var(--deep) 20%, var(--night) 88%); }
  .rays { position: absolute; inset: 0;
    background:
      radial-gradient(circle at 208px 138px, color-mix(in oklab, var(--glow) 70%, transparent) 100px, color-mix(in oklab, var(--mid) 45%, transparent) 170px, transparent 260px);
  }
  .rays::after { content: ''; position: absolute; inset: 0;
    background: repeating-conic-gradient(from 4deg at 208px 138px, color-mix(in oklab, var(--glow) 16%, transparent) 0 5deg, transparent 5deg 15deg);
    mask-image: radial-gradient(circle at 208px 138px, #000 110px, transparent 290px); }
  .column { position: absolute; left: 22px; top: 0; bottom: 0; width: 56px; border-inline: 2px solid #0c080a;
    background:
      linear-gradient(90deg, transparent 6px, var(--glow) 6px 7px, transparent 7px 45px, var(--glow) 45px 46px, transparent 46px),
      linear-gradient(90deg, var(--mid), var(--inlay) 50%, var(--mid));
  }
  .column::after { content: ''; position: absolute; inset: 0 14px; opacity: .3;
    background: conic-gradient(from 45deg, var(--night) 25%, transparent 0 50%, var(--night) 0 75%, transparent 0) 0 0 / 24px 24px; }
  .grain { position: absolute; inset: 0; opacity: .55; }
  .window { position: absolute; left: 92px; top: 22px; width: 232px; height: 232px; overflow: hidden; border-radius: 50%;
    background: radial-gradient(circle at 50% 42%, var(--mid), var(--night) 76%); }
  .art { position: absolute; inset: 14px; color: #fff0cc; }
  .art :global(img), .art :global(svg) { width: 100%; height: 100%; }
  .window:has(:global(img)) .art { inset: 0; }
  .absent .window, .absent .ring { filter: saturate(.35) brightness(.7); }
  .methods { position: absolute; left: 28px; top: 100px; display: grid; gap: 4px; }
  h4 { position: absolute; left: 92px; top: 257px; width: 254px; height: 80px; margin: 0; overflow: hidden; display: flex; align-items: center;
    font-family: var(--font-display); font-weight: 700; line-height: 1.02; letter-spacing: -.005em; color: #fff6e0; text-shadow: 0 2px 0 #0c080a, 0 0 10px #000c; text-wrap: balance; }
  .plate { position: absolute; left: 14px; top: 338px; width: 332px; height: 106px; box-sizing: border-box; padding: 4px 14px; overflow: hidden; display: grid; place-items: center; text-align: center;
    background: color-mix(in oklab, var(--tint) 17%, #130e11); border-block: 2px solid var(--tint); box-shadow: 0 0 0 2px #0c080a, 0 6px 10px #0008; }
  .sigil { position: absolute; right: 0; top: 0; width: 104px; height: 102px; background: var(--glow); opacity: .1; mask-size: contain; mask-repeat: no-repeat; mask-position: center; }
  p { position: relative; margin: 0; font: 600 24px/28px Georgia, serif; text-wrap: balance; }
  .long p { font-size: 20px; line-height: 24px; }
  .only { position: relative; display: flex; gap: 18px; scale: 1.25; }
  .crest { position: absolute; left: 17px; top: 268px; }
  .blank { position: absolute; left: 31px; top: 278px; width: 34px; height: 34px; rotate: 45deg; background: var(--night); border: 3px solid var(--glow); box-shadow: 0 0 0 3px #0c080a, inset 0 0 0 5px var(--mid); }
  .drops { position: absolute; left: 92px; top: 444px; width: 230px; height: 56px; }
  .cost { position: absolute; left: -12px; top: -14px; }
  s { position: absolute; right: -6px; bottom: 0; display: grid; place-items: center; width: 29px; height: 29px; border-radius: 50%; background: #efe4c6; color: #20130c; border: 2px solid #1d120c; font: 700 18px/1 var(--font-display); text-decoration-thickness: 3px; }
</style>
