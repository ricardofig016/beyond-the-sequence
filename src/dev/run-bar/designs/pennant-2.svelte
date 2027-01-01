<script lang="ts" module>
  export const meta = { title: 'Pennant II' };
</script>

<script lang="ts">
  import { Coins } from '@lucide/svelte';
  import SequenceCrest from '../../../ui/card/SequenceCrest.svelte';
  import Count from '../../../ui/hud/Count.svelte';
  import { parts } from '../picks.svelte.ts';
  import type { HudProps } from '../../../ui/hud/model.ts';

  let { hud, onDeck, onSettings }: HudProps = $props();
</script>

<div class="hud" style:--way={hud.pathway.color}>
  <div class="banner">
    <i class="rod" aria-hidden="true"></i>
    <div class="trim">
      <div class="cloth">
        <img class="watermark" src={hud.pathway.symbol.line} alt="" />
        <div class="crest" class:saint={hud.pathway.sequence === 1}>
          <SequenceCrest pathway={hud.pathway} size={hud.pathway.sequence === 1 ? 68 : 78} />
        </div>
        <strong class="m-stamp">{hud.pathway.name}</strong>
        <span class="m-stamp">{hud.pathway.sequenceName}</span>
        <div class="convergence"><parts.Convergence value={hud.convergence} size={38} /></div>
      </div>
    </div>
  </div>

  <div class="field">
    <div class="top">
      <div class="stats m-plate">
        <parts.Vitals {hud} icon={parts.stabilityIcon} />
        <span class="money m-stamp" data-tip="Money · {hud.money}"><Coins size={19} /><Count value={hud.money} /></span>
        <span class="floor m-stamp" data-tip="Floor {hud.floor}">Floor <Count value={hud.floor} /></span>
      </div>
      <div class="buttons">
        <parts.Deck {hud} onclick={onDeck} />
        <parts.Settings onclick={onSettings} />
      </div>
    </div>
    <div class="held">
      <div class="items">
        {#each hud.items as item (item.id)}<parts.Item {item} />{/each}
      </div>
      <div class="belt">
        {#each hud.consumables as item (item.id)}<parts.Item {item} />{/each}
      </div>
    </div>
  </div>
</div>

<style>
  .hud { position: absolute; inset: 0; pointer-events: none; color: #e8dab8; font: 18px var(--font-display); }
  .banner { position: absolute; left: 28px; top: 0; width: 136px; filter: drop-shadow(0 10px 12px #000d); pointer-events: auto; }
  /* A turned rod with ball finials. */
  .rod { position: absolute; z-index: 1; left: -8px; right: -8px; top: 2px; height: 10px; background: var(--brass-rod); box-shadow: 0 3px 5px #000b; }
  .rod::before, .rod::after { content: ''; position: absolute; top: -3px; width: 16px; height: 16px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #fff0c0, #b08a45 45%, #3f2c12); }
  .rod::before { left: -9px; }
  .rod::after { right: -9px; }
  .trim, .cloth { --point: polygon(0 0, 100% 0, 100% calc(100% - 34px), 50% 100%, 0 calc(100% - 34px)); clip-path: var(--point); }
  /* The hem is a band of banded gold with a dark line inside it. */
  .trim { padding: 0 4px 5px; background: var(--brass); }
  /* Velvet: folds of light and shade over grain. */
  .cloth { position: relative; isolation: isolate; display: grid; justify-items: center; gap: 2px; padding: 24px 8px 40px; text-align: center; background: linear-gradient(90deg, #0009, #0001 18%, #ffffff17 30%, #0004 46%, #ffffff12 66%, #0002 80%, #000a), linear-gradient(oklch(from var(--way) .27 min(c, .1) h / .82) 0 0), var(--grain), oklch(from var(--way) .27 min(c, .1) h); box-shadow: inset 0 14px 14px -6px #000c; }
  .cloth::after { content: ''; position: absolute; inset: 0 6px 9px; z-index: -1; background: repeating-linear-gradient(135deg, #f6dc9a 0 3px, #8d6a32 3px 5px); opacity: .6; clip-path: polygon(0 0, 2px 0, 2px calc(100% - 31px), 50% calc(100% - 2.5px), calc(100% - 2px) calc(100% - 31px), calc(100% - 2px) 0, 100% 0, 100% calc(100% - 30px), 50% 100%, 0 calc(100% - 30px)); }
  .watermark { position: absolute; z-index: -1; left: 50%; bottom: 20px; width: 124px; translate: -50%; opacity: .1; filter: brightness(0) invert(.9) sepia(.4); }
  .crest { display: grid; place-items: center; height: 82px; }
  .crest.saint { height: 96px; padding-top: 16px; }
  strong { margin-top: 4px; font-size: 13px; line-height: 1.35; letter-spacing: .08em; text-wrap: balance; }
  .cloth span { font: italic 16px/1.15 var(--font-body); text-wrap: balance; }
  .convergence { display: grid; place-items: center; margin-top: 8px; }
  .field { position: absolute; left: 180px; right: 18px; top: 8px; display: grid; gap: 14px; }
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
