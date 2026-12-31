<script lang="ts">
  // The versions of the gilded card that came before the game's: light, dark and dark II.
  import type { Snippet } from 'svelte';
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import CardArt from '../../../../ui/CardArt.svelte';
  import type { ChallengeType } from '../../../../content/cards.ts';
  import AbsentMark from '../../../../ui/card/AbsentMark.svelte';
  import Border from '../../../../ui/card/Border.svelte';
  import { grain } from '../../../../ui/card/grain.ts';
  import Halo from '../../../../ui/card/Halo.svelte';
  import MethodToken from '../../../../ui/card/MethodToken.svelte';
  import type { CardModel } from '../../../../ui/card/model.ts';
  import SequenceCrest from '../../../../ui/card/SequenceCrest.svelte';
  import { lowerWindow, notched, outline } from '../../../../ui/card/shape.ts';
  import SpiritFlame from '../../../../ui/card/SpiritFlame.svelte';
  import WaxDrops from '../selectors/WaxDrops.svelte';

  interface Props {
    card: CardModel;
    /** The room the player is looking at. The card may not work in it. */
    challenge: ChallengeType;
    /** Lets the player peek at the card's other challenges. */
    onchallenge?: (challenge: ChallengeType) => void;
    /** A smoked-ink text panel, with the pathway colours of the card's back. */
    dark?: boolean;
    /** With `dark`: quieter grain, a large symbol behind the text and a dark flame. */
    calm?: boolean;
    /** Replaces the wax drops. */
    selector?: Snippet;
  }
  let { card, challenge, onchallenge, dark = false, calm = false, selector }: Props = $props();
  const id = $props.id();
  const pathway = $derived(card.pathways[0]);
  const effect = $derived(card.challenges[challenge]);
  const methods = $derived(effect?.methods ?? []);
  const text = $derived(effect?.text ?? '');
  const turn = $derived(challengeTypes.indexOf(challenge) * 60);

  // The ring round the painting's subject: its centre height and radius.
  const ring = { y: 174, r: 147 };
  const window_ = notched(10);
  // The text field rises in a shallow arc, echoing the ring above it.
  const field = lowerWindow(326, 288);
  const band = `${outline}${window_}`;

  // Methods orbit the right side of the ring; alone on a card they take the text field instead.
  const orbit = (index: number, count: number) => {
    const angle = ((index - (count - 1) / 2) * 19 + 12) * (Math.PI / 180);
    return `left:${180 + Math.cos(angle) * ring.r - 22}px;top:${ring.y + Math.sin(angle) * ring.r - 22}px`;
  };
</script>

<article class:dark class:calm style:--way={pathway?.color ?? '#8b8682'} style:--tint={challengeInfo[challenge].tint}>
  <div class="art" class:absent={!effect} style:clip-path="path('{window_}')">
    {#if card.art}
      <img src={card.art} alt="" draggable="false" />
    {:else}
      <div class="placeholder"><CardArt id={card.id} /></div>
    {/if}
    <div class="shade"></div>
  </div>

  <div class="halo"><Halo {turn} y={ring.y} r={ring.r} /></div>

  <svg class="face" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <linearGradient id="{id}-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".32" stop-color="#f6dc9a" /><stop offset=".5" stop-color="#a98240" /><stop offset=".72" stop-color="#eecf88" /><stop offset="1" stop-color="#7d5c2a" />
      </linearGradient>
      <linearGradient id="{id}-upgraded" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b4" /><stop offset=".35" stop-color="#c8972f" /><stop offset=".65" stop-color="#ffe391" /><stop offset="1" stop-color="#916515" />
      </linearGradient>
      <radialGradient id="{id}-field" gradientUnits="userSpaceOnUse" cx="180" cy="252" r="310">
        <stop class="field-lit" offset="0" /><stop class="field-deep" offset=".75" />
      </radialGradient>
      <pattern id="{id}-grain" width="192" height="192" patternUnits="userSpaceOnUse"><image href={grain} width="192" height="192" /></pattern>
      <clipPath id="{id}-text"><path d={field} /></clipPath>
    </defs>

    <path class="paper" d={field} />
    <path class="grain" d={field} fill="url(#{id}-grain)" />
    {#if pathway && calm}
      <image class="watermark" href={pathway.symbol.line} x="95" y="328" width="170" height="170" clip-path="url(#{id}-text)" />
    {/if}
    {#if pathway && !calm}
      <image class="watermark" href={pathway.symbol.line} x="238" y="370" width="130" height="130" style="clip-path: inset(0 19px 21px 0)" />
    {/if}
    <path class="arc" d="M11 326Q180 288 349 326" />
    <path class="arc-inner" d="M11 333Q180 295 349 333" />

    <!-- The pathway's band between two notched gold lines. An upgraded card fills it with gold. -->
    <path class="ground" d={band} fill-rule="evenodd" style:fill={dark ? `url(#${id}-field)` : undefined} />
    <path d={band} fill-rule="evenodd" fill="url(#{id}-grain)" />
    {#if card.upgraded}<path d={band} fill-rule="evenodd" fill="url(#{id}-upgraded)" />{/if}
    <Border gold="url(#{id}-gold)" inner={window_} width={3} />
  </svg>

  <header>
    {#if pathway}<small class:long={pathway.sequenceName.length > 17}><span>{pathway.sequenceName}</span><i></i></small>{/if}
    <h4 data-fit class:long={card.name.length > 14}>{card.name}</h4>
  </header>

  {#if methods.length && text}
    <div class="orbit">
      {#each methods as method, index (method)}
        <span style={orbit(index, methods.length)}><MethodToken {method} look="amulet" /></span>
      {/each}
    </div>
  {/if}

  <div class="drops">
    {#if selector}{@render selector()}{:else}<WaxDrops {card} {challenge} {onchallenge} />{/if}
  </div>

  <div class="text" class:long={text.length > 60} data-fit>
    {#if text}
      <p>{text}</p>
    {:else if methods.length}
      <div class="alone">{#each methods as method (method)}<MethodToken {method} look="amulet" />{/each}</div>
    {:else}
      <AbsentMark {challenge} size={52} />
    {/if}
  </div>

  <div class="cost"><SpiritFlame {card} tone={calm ? 'dark' : 'pathway'} /></div>
  {#if pathway}<div class="crest"><SequenceCrest {pathway} size={72} /></div>{/if}
</article>

<style>
  article { --gold-line: #dcb76a; --gold-pale: #f3dc9d; position: relative; width: 360px; height: 504px; }
  .art, .face, .halo { position: absolute; inset: 0; }
  .art {
    background:
      radial-gradient(ellipse 58% 40% at 50% 33%, color-mix(in oklab, var(--way) 68%, #ead9b0), transparent),
      radial-gradient(ellipse 80% 45% at 90% 58%, color-mix(in oklab, var(--way) 55%, transparent), transparent),
      repeating-conic-gradient(at 50% 34%, #ffffff0b 0 5deg, transparent 5deg 15deg),
      linear-gradient(#2a1e30, #0e0a12 75%);
  }
  img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 20%; }
  .art img, .placeholder { transition: filter .2s; }
  .art.absent img, .art.absent .placeholder { filter: saturate(.35) brightness(.7); }
  .placeholder { position: absolute; left: 62px; right: 62px; top: 46px; height: 190px; display: flex; align-items: center; filter: drop-shadow(0 6px 10px #000c); }
  .shade { position: absolute; inset: 0; background: linear-gradient(transparent 36%, #100a12b8 51%, #100a12f0 63%); }
  .halo { --lit: var(--gold-pale); pointer-events: none; -webkit-mask-image: linear-gradient(#000 204px, transparent 264px); mask-image: linear-gradient(#000 204px, transparent 264px); }
  .face { overflow: visible; pointer-events: none; }
  .paper { fill: color-mix(in oklab, var(--tint) 20%, #ecdfbd); transition: fill .2s; }
  .ground { fill: oklch(from var(--way) .24 min(c, .09) h); }
  .watermark { opacity: .13; filter: brightness(0); }
  .arc { fill: none; stroke: color-mix(in oklab, var(--way) 70%, #2a1b16); stroke-width: 7; }
  .arc-inner { fill: none; stroke: var(--gold-line); stroke-width: 2.6; }
  header { position: absolute; left: 26px; right: 26px; bottom: 221px; color: #fff4dc; text-shadow: 0 2px 3px #000, 0 0 12px #000c; pointer-events: none; }
  small { display: flex; align-items: center; gap: 8px; margin-bottom: 2px; font: 700 14px/18px var(--font-display); letter-spacing: .2em; text-transform: uppercase; color: var(--gold-pale); }
  small i { flex: 1; height: 1px; background: linear-gradient(90deg, var(--gold-line), transparent); }
  small.long { font-size: 13px; letter-spacing: .06em; }
  h4 { display: flex; flex-direction: column; justify-content: flex-end; height: 72px; box-sizing: border-box; padding-bottom: 5px; margin: 0; overflow: hidden; font: 700 34px/36px var(--font-display); }
  h4.long { font-size: 27px; line-height: 30px; }
  .orbit span { position: absolute; }
  .drops { position: absolute; left: 77px; top: 286px; width: 206px; height: 56px; }
  .text { position: absolute; left: 24px; right: 24px; top: 340px; height: 146px; overflow: hidden; display: flex; align-items: center; justify-content: center; text-align: center; color: #25160f; }
  p { margin: 0; font: 600 28px/33px var(--font-body); text-wrap: balance; }
  .long p { font-size: 24px; line-height: 28px; }
  .alone { display: flex; gap: 22px; scale: 1.35; }
  /* The colours of the card's back. */
  .field-lit { stop-color: oklch(from var(--way) .33 min(calc(c * 1.4), .12) h); }
  .field-deep { stop-color: oklch(from var(--way) .19 min(c, .07) h); }
  .dark .art {
    background:
      repeating-conic-gradient(at 50% 34%, #ffffff08 0 5deg, transparent 5deg 15deg),
      radial-gradient(circle 250px at 50% 34%, oklch(from var(--way) .44 min(calc(c * 1.4), .13) h), oklch(from var(--way) .17 min(c, .06) h));
  }
  .dark .paper { fill: #1d161c; }
  .dark .text { color: #e8dab8; }
  .dark .watermark { opacity: .11; filter: brightness(0) invert(.9) sepia(.3); }
  .calm .grain { opacity: .3; }
  .calm .text p { text-shadow: 0 1px 3px #000, 0 0 6px #1d161c; }
  .cost { position: absolute; left: -15px; top: -17px; }
  .crest { position: absolute; right: -6px; top: 4px; filter: drop-shadow(0 4px 4px #000a); }
</style>
