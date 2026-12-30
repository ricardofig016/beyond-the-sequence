<script lang="ts" module>
  export const meta = {
    title: 'Candlelit grimoire',
    kind: 'front' as const,
    note: 'A spell book with its page edges showing: an arched window in the leather, a vellum leaf pasted askew, a silk marker for the pathway, a candle for spirituality and wax drops to turn the challenge. Methods hang as amulets; a foreign card is chained.',
  };
</script>

<script lang="ts">
  import { challengeInfo, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';
  import Drops from '../../parts/occult/occult-Drops.svelte';
  import { tear } from '../../parts/occult/occult-tear.ts';
  import Token from '../../parts/occult/occult-Token.svelte';
  import { GENERIC, roman } from '../../parts/palette.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const info = $derived(challengeInfo[challenge]);
  const pathway = $derived(card.pathways[0]);
  const methods = $derived(effect?.methods ?? []);

  const pages = 'M22 30L344 24L353 40L349 488L338 501L30 500L20 486Z';
  const cover = 'M10 22Q12 10 26 11L150 14L322 8Q336 9 336 22L333 150L339 262L334 478Q334 490 320 490L180 486L24 491Q9 490 9 476L13 300L6 200Z';
  const arch = 'M36 262V116C40 66 96 38 166 24C236 38 300 66 304 116V262Z';
  const leaf = `M20 292${tear(20, 292, 322, 284, 22, 3)}${tear(322, 284, 326, 470, 12, 3)}${tear(326, 470, 22, 476, 26, 3.5)}${tear(22, 476, 20, 292, 12, 2.5)}Z`;
  const size = $derived(card.name.length > 18 ? 20 : card.name.length > 13 ? 27 : 31);
  const long = $derived((effect?.text.length ?? 0) > 60);
</script>

<article class:upgraded={card.upgraded} class:unaffordable={!card.affordable}>
  <svg class="layer book" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <filter id="{uid}-leather" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="4" seed="11" result="n" />
        <feDiffuseLighting in="n" surfaceScale="2.2" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="52" /></feDiffuseLighting>
        <feBlend in="SourceGraphic" in2="l" mode="multiply" />
        <feComposite in2="SourceAlpha" operator="in" />
      </filter>
    </defs>
    <!-- The pale page block keeps the outline readable on dark; its dark rim on light. -->
    <path d={pages} fill={card.upgraded ? '#f0c65a' : '#eadfc0'} stroke="#160d09" stroke-width="4" />
    <path d="M340 40L338 488M345 44L343 490M32 495L332 496M30 491L334 492" stroke={card.upgraded ? '#8d631c' : '#9d8a66'} stroke-width="1.3" fill="none" />
    <path d={cover} fill="#4a2b27" stroke="#160d09" stroke-width="4" filter="url(#{uid}-leather)" />
    <path d={cover} fill="none" stroke={card.upgraded ? '#ffd76e' : '#b99a62'} stroke-width={card.upgraded ? 3.5 : 1.5} transform="translate(8.5 9) scale(.95 .962)" />
    <path d="M30 24V478" stroke="#160d09" stroke-width="3" opacity=".6" />
  </svg>

  <div class="art" style:clip-path="path('{arch}')"><Artwork {card} /></div>

  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <linearGradient id="{uid}-brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4dc9c" /><stop offset=".5" stop-color="#8d6a30" /><stop offset="1" stop-color="#d8b770" /></linearGradient>
      <filter id="{uid}-grain" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="5" seed="4" result="n" />
        <feColorMatrix in="n" values="0 0 0 0 .35  0 0 0 0 .2  0 0 0 0 .07  .9 0 0 0 -.36" result="s" />
        <feMerge result="m"><feMergeNode in="SourceGraphic" /><feMergeNode in="s" /></feMerge>
        <feComposite in="m" in2="SourceAlpha" operator="in" />
      </filter>
    </defs>
    <path d={arch} fill="none" stroke="#160d09" stroke-width="10" />
    <path d={arch} fill="none" stroke="url(#{uid}-brass)" stroke-width="5" />
    <!-- Brass corner and nails, deliberately on two corners only. -->
    <path d="M336 454V492H290Q298 480 310 480Q306 466 318 470Q324 458 336 454Z" fill="url(#{uid}-brass)" stroke="#160d09" stroke-width="2.5" />
    <path d={leaf} fill="#000" opacity=".45" transform="translate(3 5)" />
    <path d={leaf} fill="#ecdfbb" stroke="#6b4c2a" stroke-width="1.5" filter="url(#{uid}-grain)" />
    {#if effect}<path d={leaf} fill={info.tint} opacity=".2" />{/if}
    <!-- A ritual circle faintly drawn under the words. -->
    <g fill="none" stroke="#6b3b22" opacity=".16" stroke-width="2">
      <circle cx="172" cy="374" r="72" /><circle cx="172" cy="374" r="62" /><path d="M172 312L226 405H118ZM172 436L118 343H226Z" />
    </g>
    <path d="M28 251L318 240L310 268L322 292L32 301L40 276Z" fill="#000" opacity=".4" transform="translate(2 5)" />
    <path d="M28 251L318 240L310 268L322 292L32 301L40 276Z" fill="#23151a" stroke="url(#{uid}-brass)" stroke-width="3" />
  </svg>

  <div class="marker" class:generic={!pathway} style:--path={pathway?.color ?? GENERIC}
    role="img" aria-label={pathway ? `${pathway.name}, Sequence ${pathway.sequence} ${pathway.sequenceName}` : 'Generic'}
    title={pathway ? `${pathway.name} · Sequence ${pathway.sequence} ${pathway.sequenceName}` : 'Generic'}>
    <i></i>
    {#if pathway}<span><img src={pathway.symbol.color} alt="" draggable="false" /></span><b>{roman[pathway.sequence]}</b>{/if}
  </div>

  {#if methods.length}
    <div class="amulets">
      {#each methods as method (method)}<Token {method} look="amulet" />{/each}
    </div>
  {/if}

  {#if card.foreign}
    <svg class="layer chain" viewBox="0 0 360 504" role="img" aria-label="Foreign pathway">
      <title>Foreign pathway: chained</title>
      <g transform="translate(0 -14)">
      {#each Array(9) as _, i (i)}
        <g transform="translate({2 + i * 19} {142 + i * 13}) rotate(34)">
          {#if i % 2}<rect x="-13" y="-3.500" width="26" height="7" rx="3.500" />{:else}<ellipse rx="15" ry="10" />{/if}
        </g>
      {/each}
      <path class="shackle" d="M62 208V196Q62 180 76 180Q90 180 90 196V208" />
      <path class="lock" d="M50 204H102L98 244Q76 258 54 244Z" />
      <path class="ward" d="M63 217L89 241M89 217L63 241" />
      </g>
    </svg>
  {/if}

  <h4 data-fit class:two={card.name.length > 18} style:font-size="{size}px">{card.name}</h4>

  <div class="text" class:long data-fit>
    {#if effect}
      {#if effect.text}<p>{effect.text}</p>{:else}<p class="rite">{methods.map((method) => methodInfo[method].label).join(' and ')}</p>{/if}
    {:else}
      <p class="none" role="img" aria-label="No use in {info.label}"><info.icon size={60} strokeWidth={1.5} /></p>
    {/if}
  </div>

  <div class="drops"><Drops {card} {challenge} {onchallenge} look="wax" /></div>

  <div class="candle">
    <svg viewBox="0 0 100 130" aria-hidden="true">
      <path d="M22 86Q50 74 78 86L76 114Q84 122 70 124H28Q18 122 24 112L24 102Q18 98 22 86Z" fill="#ded1ae" stroke="#1d120c" stroke-width="3" />
      <path d="M22 87Q34 94 33 104Q34 113 40 105Q40 93 52 94Q66 95 64 112Q70 118 73 104V88Q50 78 22 87Z" fill="#f5ecd2" />
      {#if !card.affordable}<path d="M50 20C36 8 62 4 48 -12" fill="none" stroke="#b9b3bd" stroke-width="3" opacity=".8" />{/if}
    </svg>
    <div class="flame"><Cost {card} variant="flame" size={92} /></div>
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #27170c; text-shadow: none; }
  .layer { position: absolute; inset: 0; width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .book { filter: drop-shadow(0 4px 4px #0007); }
  .upgraded .book { filter: drop-shadow(0 0 9px #f2bd45); }
  .art { position: absolute; left: 0; top: 0; width: 360px; height: 504px; background: #150e16; }
  /* The drawing is laid out in the window only; the clip stays in card coordinates. */
  .art :global(svg), .art :global(img) { position: absolute; left: 36px; top: 34px; width: 268px; height: 222px; color: #ffe3ad; }
  .marker { position: absolute; left: 270px; top: -4px; width: 52px; height: 132px; filter: drop-shadow(2px 4px 3px #0009); }
  .marker i { position: absolute; inset: 0; background: #160d09; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%); }
  .marker i::after { content: ''; position: absolute; inset: 3px; background: linear-gradient(90deg, #0004, #fff3 40%, #0003), var(--path); border-inline: 3px double #f3e7c6; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%); }
  .marker.generic { height: 100px; }
  .marker span { position: absolute; left: 5px; top: 36px; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; background: #140d14; border: 2px solid #f3e7c6; }
  .marker img { width: 31px; height: 31px; object-fit: contain; }
  .marker b { position: absolute; left: 6px; right: 6px; top: 83px; font: 700 17px/22px var(--font-display); text-align: center; color: #fff6de; background: #140d14; border-radius: 3px; }
  .amulets { position: absolute; left: 298px; top: 132px; display: grid; gap: 5px; justify-items: center; width: 44px; }
  .amulets::before { content: ''; position: absolute; left: 21px; top: -12px; bottom: 16px; width: 3px; background: #d8c08a; z-index: -1; }
  .amulets :global(span:nth-child(2)) { translate: 9px 0; }
  .chain { filter: drop-shadow(0 4px 3px #000b); }
  .chain ellipse { fill: none; stroke: #c9c9cf; stroke-width: 6; paint-order: stroke; }
  .chain rect { fill: #8d8d96; stroke: #111; stroke-width: 2; }
  .chain g ellipse { stroke: #b9bac2; }
  .shackle { fill: none; stroke: #b9bac2; stroke-width: 8; }
  .lock { fill: #2a2830; stroke: #e6e6ea; stroke-width: 4; }
  .ward { stroke: #e6e6ea; stroke-width: 6; }
  h4 { position: absolute; left: 40px; top: 248px; width: 270px; height: 46px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font-family: var(--font-display); font-weight: 700; line-height: 46px; color: #ffebbd; rotate: -2deg; }
  h4.two { top: 248px; left: 55px; width: 240px; height: 44px; line-height: 21px; white-space: normal; }
  .text { position: absolute; left: 28px; top: 298px; width: 290px; height: 146px; overflow: hidden; display: grid; place-items: center; text-align: center; }
  p { margin: 0; font: 600 25px/29px Georgia, serif; }
  .long p { font-size: 21px; line-height: 24px; }
  .rite { font: italic 600 23px/30px Georgia, serif; }
  .none { opacity: .4; rotate: -8deg; padding: 6px 16px; background: linear-gradient(to top right, transparent 48.5%, #24150d 48.5% 51.5%, transparent 51.5%); }
  .drops { position: absolute; left: 62px; top: 446px; width: 228px; height: 58px; rotate: -1deg; }
  .candle { position: absolute; left: -16px; top: -18px; width: 100px; height: 130px; }
  .candle > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 4px 4px #0009); }
  .flame { position: absolute; left: 4px; top: -2px; }
  .unaffordable .flame { filter: grayscale(1) brightness(.65); }
  s { position: absolute; right: -2px; top: 62px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #ecdfbd; border: 2px solid #1d120c; font: 700 19px/1 var(--font-display); text-decoration-thickness: 3px; }
</style>
