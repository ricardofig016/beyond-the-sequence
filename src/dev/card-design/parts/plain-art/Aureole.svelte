<script lang="ts">
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import AbsentMark from '../AbsentMark.svelte';
  import Flame from '../artfirst/Flame.svelte';
  import { grain } from '../grain.ts';
  import Crest from '../../designs/tiers/crest-tracery.svelte';
  import Token from '../occult/occult-Token.svelte';
  import WaxDrops from '../selectors/WaxDrops.svelte';
  import Border from './Border.svelte';
  import Halo from './Halo.svelte';
  import { lowerWindow, notched, outline, window_ } from './shape.ts';

  // The gilded band is a little wider than the frame it replaces.
  const gildedWindow = notched(10);

  // Framed holds the painting in a medallion inside the ring, so any opaque rectangle works.
  let { card, challenge, onchallenge, framed = false, gilded = false }: Omit<FrontProps, 'onchallenge'> & { onchallenge?: FrontProps['onchallenge']; framed?: boolean; gilded?: boolean } = $props();
  // The ring's centre height and radius.
  const ring = $derived(framed ? { y: 147, r: 129 } : { y: 174, r: 147 });
  const id = $props.id();
  const pathway = $derived(card.pathways[0]);
  const effect = $derived(card.challenges[challenge]);
  const methods = $derived(effect?.methods ?? []);
  const text = $derived(effect?.text ?? '');
  const turn = $derived(challengeTypes.indexOf(challenge) * 60);

  // The text field rises in a shallow arc, echoing the ring above it.
  const field = lowerWindow(326, 288);

  // Methods orbit the right side of the ring; alone on a card they take the text field instead.
  const orbit = (index: number, count: number) => {
    const angle = ((index - (count - 1) / 2) * 19 + 12) * (Math.PI / 180);
    return `left:${180 + Math.cos(angle) * ring.r - 22}px;top:${ring.y + Math.sin(angle) * ring.r - 22}px`;
  };
</script>

<article class:framed class:gilded style:--way={pathway?.color ?? '#8b8682'} style:--tint={challengeInfo[challenge].tint}>
  <div class="art" class:absent={!effect} style:clip-path="path('{window_}')">
    {#if card.art && !framed}
      <Artwork {card} focus="50% 20%" />
    {:else if !framed}
      <div class="placeholder"><Artwork {card} /></div>
    {/if}
    <div class="shade"></div>
    {#if framed}
      <div class="medallion" class:drawing={!card.art}><Artwork {card} focus="50% 0%" /></div>
    {/if}
  </div>

  <div class="halo"><Halo {turn} y={ring.y} r={ring.r} /></div>

  <svg class="face" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <linearGradient id="{id}-frame" x1="0" y1="0" x2=".55" y2="1">
        <stop offset="0" class="lit" /><stop offset=".3" class="mid" /><stop offset=".72" class="deep" /><stop offset="1" class="mid" />
      </linearGradient>
      <linearGradient id="{id}-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b4" /><stop offset=".35" stop-color="#c8972f" /><stop offset=".65" stop-color="#ffe391" /><stop offset="1" stop-color="#916515" />
      </linearGradient>
      <pattern id="{id}-grain" width="192" height="192" patternUnits="userSpaceOnUse"><image href={grain} width="192" height="192" /></pattern>
    </defs>

    <path class="paper" d={field} />
    <path d={field} fill="url(#{id}-grain)" />
    {#if pathway}
      <image class="watermark" href={pathway.symbol.line} x="238" y="370" width="130" height="130" style="clip-path: inset(0 19px 21px 0)" />
    {/if}
    <path class="arc" d="M11 326Q180 288 349 326" />
    <path class="arc-inner" d="M11 333Q180 295 349 333" />

    {#if gilded}
      <linearGradient id="{id}-leaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".32" stop-color="#f6dc9a" /><stop offset=".5" stop-color="#a98240" /><stop offset=".72" stop-color="#eecf88" /><stop offset="1" stop-color="#7d5c2a" />
      </linearGradient>
      <path class="ground" d="{outline}{gildedWindow}" fill-rule="evenodd" />
      <path d="{outline}{gildedWindow}" fill-rule="evenodd" fill="url(#{id}-grain)" />
      {#if card.upgraded}<path d="{outline}{gildedWindow}" fill-rule="evenodd" fill="url(#{id}-gold)" />{/if}
      <Border gold="url(#{id}-leaf)" inner={gildedWindow} width={3} />
    {:else}
    <!-- The frame is the band between the card's outline and the painting's window. -->
    <path d="{outline}{window_}" fill-rule="evenodd" fill={card.upgraded ? `url(#${id}-gold)` : `url(#${id}-frame)`} />
    <path d="{outline}{window_}" fill-rule="evenodd" fill="url(#{id}-grain)" />
    <path d={outline} fill="none" stroke="#130d10" stroke-width="4" />
    <path d={outline} fill="none" class="edge" />
    <path d={window_} fill="none" stroke="#130d10" stroke-width="3.5" />
    <path class="hair" class:gilt={card.upgraded} d={window_} fill="none" />
    <!-- Scrolls in the two lower corners, the right one larger. -->
    <path class="scroll" d="M17 444C18 466 27 476 42 478C52 479 55 468 47 466C41 465 40 472 45 473M20 484C32 488 50 486 66 486" />
    <path class="scroll" d="M343 428C343 462 332 476 312 479C298 480 296 464 308 462C317 461 318 472 310 472M340 485C322 489 298 486 274 486M343 444C337 448 334 446 334 440" />
    <g class="studs">
      <path d="M6.500 244l4.500 8-4.500 8-4.500-8zM353.5 244l4.500 8-4.500 8-4.500-8zM180 493.500l9 4.500-9 4.500-9-4.500z" />
    </g>
    {/if}
  </svg>

  <header>
    {#if pathway}<small class:long={pathway.sequenceName.length > 17}><span>{pathway.sequenceName}</span><i></i></small>{/if}
    <h4 data-fit class:long={card.name.length > 14}>{card.name}</h4>
  </header>

  {#if methods.length && text}
    <div class="orbit">
      {#each methods as method, index (method)}
        <span style={orbit(index, methods.length)}><Token {method} look="amulet" /></span>
      {/each}
    </div>
  {/if}

  <div class="drops"><WaxDrops {card} {challenge} {onchallenge} /></div>

  <div class="text" class:long={text.length > 60} data-fit>
    {#if text}
      <p>{text}</p>
    {:else if methods.length}
      <div class="alone">{#each methods as method (method)}<Token {method} look="amulet" />{/each}</div>
    {:else}
      <AbsentMark {challenge} size={52} />
    {/if}
  </div>

  <div class="cost"><Flame {card} tone="pathway" /></div>
  {#if pathway}<div class="crest"><Crest {pathway} size={72} /></div>{/if}
</article>

<style>
  article {
    --lit: color-mix(in oklab, var(--way) 45%, #f8ebc8);
    position: relative; width: 360px; height: 504px;
  }
  .art, .face, .halo { position: absolute; inset: 0; }
  .art {
    background:
      radial-gradient(ellipse 58% 40% at 50% 33%, color-mix(in oklab, var(--way) 68%, #ead9b0), transparent),
      radial-gradient(ellipse 80% 45% at 90% 58%, color-mix(in oklab, var(--way) 55%, transparent), transparent),
      repeating-conic-gradient(at 50% 34%, #ffffff0b 0 5deg, transparent 5deg 15deg),
      linear-gradient(#2a1e30, #0e0a12 75%);
  }
  .art :global(img) { transition: filter .2s; }
  .art.absent :global(img), .art.absent .placeholder, .art.absent .drawing { filter: saturate(.35) brightness(.7); }
  /* Framed: the glow and rays come from the medallion's centre and carry the pathway colour. */
  .framed .art {
    background:
      radial-gradient(circle at 50% 27%, var(--lit) 22%, color-mix(in oklab, var(--way) 70%, transparent) 36%, transparent 56%),
      repeating-conic-gradient(at 50% 27%, color-mix(in oklab, var(--lit) 20%, transparent) 0 4deg, transparent 4deg 12deg),
      linear-gradient(color-mix(in oklab, var(--way) 38%, #1c121e), #0e0a12 75%);
  }
  .medallion { position: absolute; left: 62px; top: 29px; width: 236px; height: 236px; overflow: hidden; border-radius: 50%; background: radial-gradient(circle, color-mix(in oklab, var(--way) 50%, #2a1e30), #0e0a12 75%); box-shadow: 0 0 0 4px #140d12, 0 0 0 6px var(--lit), 0 0 0 9px #140d12, 0 6px 18px 8px #0009; }
  .medallion::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: linear-gradient(transparent 62%, #100a12d0 90%); box-shadow: inset 0 0 14px 2px #100a1290; }
  .medallion.drawing { display: grid; place-items: center; background: repeating-conic-gradient(#ffffff0d 0 5deg, transparent 5deg 15deg), radial-gradient(circle, color-mix(in oklab, var(--way) 75%, #ead9b0), color-mix(in oklab, var(--way) 45%, #1c121e) 68%, #140d18); }
  .medallion.drawing > :global(*) { max-width: 80%; max-height: 80%; margin-bottom: 14px; }
  .placeholder { position: absolute; left: 62px; right: 62px; top: 46px; height: 190px; display: flex; align-items: center; filter: drop-shadow(0 6px 10px #000c); }
  .shade { position: absolute; inset: 0; background: linear-gradient(transparent 36%, #100a12b8 51%, #100a12f0 63%); }
  .halo { pointer-events: none; -webkit-mask-image: linear-gradient(#000 204px, transparent 264px); mask-image: linear-gradient(#000 204px, transparent 264px); }
  .edge { stroke: var(--lit); stroke-width: 1.3; }
  .scroll { fill: none; stroke: color-mix(in oklab, var(--way) 55%, #4a3020); stroke-width: 1.6; stroke-linecap: round; opacity: .65; }
  .face { overflow: visible; pointer-events: none; }
  .lit { stop-color: var(--lit); }
  .mid { stop-color: var(--way); }
  .deep { stop-color: color-mix(in oklab, var(--way) 45%, #171018); }
  .paper { fill: color-mix(in oklab, var(--tint) 20%, #ecdfbd); transition: fill .2s; }
  .watermark { opacity: .13; filter: brightness(0); }
  .arc { fill: none; stroke: color-mix(in oklab, var(--way) 70%, #2a1b16); stroke-width: 7; }
  .arc-inner { fill: none; stroke: color-mix(in oklab, var(--tint) 45%, #4a3424); stroke-width: 1.5; }
  .hair { stroke: var(--lit); stroke-width: 1; }
  .hair.gilt { stroke: var(--way); stroke-width: 2; }
  .studs { fill: #f6e8c1; stroke: #1a1014; stroke-width: 1.5; }
  /* Gilded: the engraving's gold on the linework only, leaving the pathway its fields. */
  .gilded { --gold-line: #dcb76a; --gold-pale: #f3dc9d; }
  .ground { fill: oklch(from var(--way) .24 min(c, .09) h); }
  .gilded .arc-inner { stroke: var(--gold-line); stroke-width: 2.6; }
  .gilded .halo { --lit: var(--gold-pale); }
  .gilded small { color: var(--gold-pale); }
  .gilded small i { background: linear-gradient(90deg, var(--gold-line), transparent); }
  header { position: absolute; left: 26px; right: 26px; bottom: 221px; color: #fff4dc; text-shadow: 0 2px 3px #000, 0 0 12px #000c; pointer-events: none; }
  small i { flex: 1; height: 1px; background: linear-gradient(90deg, var(--lit), transparent); }
  small { display: flex; align-items: center; gap: 8px; margin-bottom: 2px; font: 700 14px/18px var(--font-display); letter-spacing: .2em; text-transform: uppercase; color: var(--lit); }
  small.long { font-size: 13px; letter-spacing: .06em; }
  h4 { display: flex; flex-direction: column; justify-content: flex-end; height: 72px; box-sizing: border-box; padding-bottom: 5px; margin: 0; overflow: hidden; font: 700 34px/36px var(--font-display); }
  h4.long { font-size: 27px; line-height: 30px; }
  .orbit span { position: absolute; }
  .drops { position: absolute; left: 77px; top: 286px; width: 206px; height: 56px; }
  .text { position: absolute; left: 24px; right: 24px; top: 340px; height: 146px; overflow: hidden; display: flex; align-items: center; justify-content: center; text-align: center; color: #25160f; }
  p { margin: 0; font: 600 28px/33px var(--font-body); text-wrap: balance; }
  .long p { font-size: 24px; line-height: 28px; }
  .alone { display: flex; gap: 22px; scale: 1.35; }
  .cost { position: absolute; left: -15px; top: -17px; }
  .crest { position: absolute; right: -6px; top: 4px; filter: drop-shadow(0 4px 4px #000a); }
</style>
