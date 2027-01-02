<script lang="ts">
  import { Brain, Coins } from '@lucide/svelte';
  import SequenceCrest from '../card/SequenceCrest.svelte';
  import CardPile from './CardPile.svelte';
  import Count from './Count.svelte';
  import CrimsonMoon from './CrimsonMoon.svelte';
  import GearButton from './GearButton.svelte';
  import Item from './Item.svelte';
  import './material.ts';
  import type { HudParts, HudProps } from './model.ts';
  import VitalTubes from './VitalTubes.svelte';

  const chosen: HudParts = { Item, Vitals: VitalTubes, Convergence: CrimsonMoon, Deck: CardPile, Settings: GearButton, stabilityIcon: Brain };

  // The lab passes its own parts and watermark to try others in the same bar.
  let { hud, onDeck, onSettings, parts = chosen, watermark = hud.pathway.symbol.line }: HudProps & { parts?: HudParts; watermark?: string } = $props();
</script>

<div class="hud" style:--way={hud.pathway.color}>
  <div class="banner">
    <!-- The rod and the loops tied over it stay still; only the cloth below them sways. -->
    <i class="rod" aria-hidden="true"><b class="finial"></b><b class="finial right"></b></i>
    <div class="hang">
      <div class="trim">
        <div class="cloth">
          <img class="watermark" src={watermark} alt="" />
          <div class="crest" class:saint={hud.pathway.sequence === 1}>
            <SequenceCrest pathway={hud.pathway} size={hud.pathway.sequence === 1 ? 68 : 78} />
          </div>
          <strong class="m-stamp">{hud.pathway.name}</strong>
          <span class="m-stamp">{hud.pathway.sequenceName}</span>
          <div class="convergence"><parts.Convergence value={hud.convergence} size={38} /></div>
        </div>
      </div>
    </div>
    <i class="loops" aria-hidden="true"><b></b><b></b><b></b></i>
  </div>

  <div class="field">
    <div class="top">
      <div class="stats m-plate">
        <parts.Vitals {hud} icon={parts.stabilityIcon} />
        <span class="money m-stamp" role="img" aria-label="Money {hud.money}" data-tip="Money · {hud.money}"><Coins size={19} /><Count value={hud.money} /></span>
        <span class="floor m-stamp" data-tip="Floor {hud.floor}">Floor <Count value={hud.floor} /></span>
      </div>
      <div class="buttons">
        <parts.Deck {hud} onclick={onDeck} />
        <parts.Settings onclick={onSettings} />
      </div>
    </div>
    {#if hud.items.length || hud.consumables.length}
      <div class="held">
        <div class="items">
          {#each hud.items as item (item.id)}<parts.Item {item} />{/each}
        </div>
        <div class="belt">
          {#each hud.consumables as item (item.id)}<parts.Item {item} />{/each}
        </div>
      </div>
    {/if}
  </div>
</div>

<style>
  .hud { position: relative; pointer-events: none; color: #e8dab8; font: 18px var(--font-display); }
  .banner { position: absolute; left: 46px; top: 0; width: 136px; filter: drop-shadow(0 10px 12px #000d); pointer-events: auto; }
  /* A slim brass rod, ending in a collar and a spearhead on each side. */
  .rod { z-index: 1; position: absolute; left: -7px; right: -7px; top: 7px; height: 7px; background: var(--brass-rod); box-shadow: 0 3px 4px #000b; }
  .finial { position: absolute; right: 100%; top: -5px; width: 18px; height: 17px; scale: -1 1; }
  .finial.right { right: auto; left: 100%; scale: 1; }
  .finial::before { content: ''; position: absolute; left: 0; top: 2px; width: 4px; height: 13px; border-radius: 1px; background: var(--brass-rod); box-shadow: 0 0 0 1px #1a1108; }
  .finial::after { content: ''; position: absolute; left: 5px; top: 0; width: 15px; height: 17px; background: linear-gradient(#fff0 47%, #3f2c1299 53%, #fff0 92%), var(--brass-rod); clip-path: polygon(0 36%, 22% 4%, 46% 12%, 100% 50%, 46% 88%, 22% 96%, 0 64%); }
  /* Three tabs of the same cloth looped over the rod, which shows between them. */
  .loops { z-index: 1; position: absolute; left: 0; right: 0; top: 4px; display: flex; justify-content: space-between; }
  .loops b { width: 20px; height: 19px; border: solid transparent; border-width: 1px 2px 2px; border-radius: 4px 4px 2px 2px; background: linear-gradient(#0009, #ffffff2b 28%, #0000 52%, #0006 72%, #0000) padding-box, linear-gradient(oklch(from var(--way) .29 min(c, .1) h) 0 0) padding-box, var(--brass) border-box; box-shadow: 0 3px 4px #000a; }
  /* Its own layer, drawn once and turned as one picture, so no line of lettering snaps to the pixel grid by itself. */
  .hang { padding-top: 11px; transform-origin: 50% 11px; will-change: transform; }
  .trim, .cloth { --point: polygon(0 0, 100% 0, 100% calc(100% - 34px), 50% 100%, 0 calc(100% - 34px)); clip-path: var(--point); }
  /* The hem is a band of banded gold with a dark line inside it. */
  .trim { padding: 0 4px 5px; background: var(--brass); }
  /* Velvet: folds of light and shade over grain. */
  .cloth { position: relative; isolation: isolate; display: grid; justify-items: center; gap: 2px; padding: 18px 8px 40px; text-align: center; background: linear-gradient(90deg, #0009, #0001 18%, #ffffff17 30%, #0004 46%, #ffffff12 66%, #0002 80%, #000a), linear-gradient(oklch(from var(--way) .27 min(c, .1) h / .82) 0 0), var(--grain), oklch(from var(--way) .27 min(c, .1) h); box-shadow: inset 0 14px 14px -6px #000c; }
  /* Two fine gold lines following the shape, just inside the hem. */
  .cloth::after { content: ''; position: absolute; inset: 0 5px 8px; z-index: -1; background: #f0cf8670; clip-path: polygon(0 0, 1px 0, 1px calc(100% - 31px), 50% calc(100% - 1.5px), calc(100% - 1px) calc(100% - 31px), calc(100% - 1px) 0, 100% 0, 100% calc(100% - 30px), 50% 100%, 0 calc(100% - 30px)); }
  .watermark { position: absolute; z-index: -1; left: 50%; top: 50%; width: 148px; max-width: none; translate: -50% -50%; opacity: .09; filter: brightness(0) invert(.9) sepia(.4); }
  .crest { display: grid; place-items: center; height: 82px; }
  .crest.saint { height: 96px; padding-top: 16px; }
  strong { margin-top: 9px; font-size: 13px; line-height: 1.35; letter-spacing: .08em; text-wrap: balance; }
  .cloth span { font: italic 16px/1.15 var(--font-body); text-wrap: balance; }
  .convergence { display: grid; place-items: center; margin-top: 8px; }
  /* One quick swing to the left on hover, then it settles. */
  @media (prefers-reduced-motion: no-preference) {
    .banner:hover .hang { animation: wave .7s; }
    @keyframes wave {
      0% { rotate: 0deg; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
      38% { rotate: 1.7deg; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
      100% { rotate: 0deg; }
    }
  }
  /* The field gives the bar its height. The banner hangs below it, clear of a centred page. */
  .field { display: grid; gap: 14px; margin: 0 18px 0 226px; padding-top: 8px; }
  .top, .held { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; }
  .stats { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 22px; min-height: 62px; padding: 0 12px; pointer-events: auto; filter: drop-shadow(0 6px 8px #000b); }
  .stats > span { display: flex; align-items: center; gap: 6px; font-size: 20px; font-variant-numeric: lining-nums; }
  .money { color: #f0cf86; }
  .stats > .floor { font-size: 14px; letter-spacing: .14em; text-transform: uppercase; }
  .buttons { flex: none; display: flex; align-items: center; gap: 16px; padding-top: 4px; }
  .items, .belt { display: flex; flex-wrap: wrap; align-content: flex-start; row-gap: 12px; column-gap: 8px; }
  .items { max-width: 566px; }
  .belt { flex: none; justify-content: flex-end; max-width: 326px; }
</style>
