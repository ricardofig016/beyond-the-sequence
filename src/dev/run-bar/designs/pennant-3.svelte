<script lang="ts" module>
  export const meta = { title: 'Pennant III' };
</script>

<script lang="ts">
  import { Coins } from '@lucide/svelte';
  import SequenceCrest from '../../../ui/card/SequenceCrest.svelte';
  import Count from '../Count.svelte';
  import { parts } from '../picks.svelte.ts';
  import { BANNER, hang } from '../banner.ts';
  import type { HudProps } from '../model.ts';

  let { hud, onDeck, onSettings }: HudProps = $props();

  // Derived, so the cloth is only repainted when the pathway changes, not with every value.
  const color = $derived(hud.pathway.color);
  const symbol = $derived(hud.pathway.symbol.line);

  function pennant(canvas: HTMLCanvasElement) {
    const riders = canvas.parentElement!.querySelectorAll<HTMLElement>('[data-y]');
    return hang(canvas, color, symbol, (sway) =>
      riders.forEach((rider) => (rider.style.translate = `+{sway(Number(rider.dataset.y)).toFixed(2)}px 0`)));
  }
</script>

<div class="hud" style:--way={hud.pathway.color}>
  <div class="banner">
    <canvas style:width="{BANNER.width}px" style:height="{BANNER.height}px" aria-hidden="true" {@attach pennant}></canvas>
    <div class="rider crest" data-y="50" class:saint={hud.pathway.sequence === 1}>
      <SequenceCrest pathway={hud.pathway} size={hud.pathway.sequence === 1 ? 66 : 74} />
    </div>
    <div class="rider name m-stamp" data-y="135">
      <strong>{hud.pathway.name}</strong>
      <span>{hud.pathway.sequenceName}</span>
    </div>
    <div class="rider convergence" data-y="195"><parts.Convergence value={hud.convergence} size={44} /></div>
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
  .banner { position: absolute; left: 6px; top: 0; width: 200px; height: 320px; }
  canvas { display: block; }
  .rider { position: absolute; left: 34px; width: 132px; display: grid; justify-items: center; text-align: center; pointer-events: auto; }
  .crest { top: 50px; height: 82px; align-content: center; }
  .crest.saint { top: 58px; }
  .name { top: 133px; height: 72px; align-content: center; line-height: 1.15; gap: 2px; }
  strong { padding: 0 16px; font-size: 12px; letter-spacing: .07em; text-wrap: balance; }
  .name span { padding: 0 16px; font: italic 15px/1.1 var(--font-body); text-wrap: balance; }
  .convergence { top: 209px; }
  .field { position: absolute; left: 246px; right: 18px; top: 8px; display: grid; gap: 14px; }
  .top, .held { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; }
  .stats { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 22px; min-height: 62px; padding: 0 12px; pointer-events: auto; filter: drop-shadow(0 6px 8px #000b); }
  .stats > span { display: flex; align-items: center; gap: 6px; font-size: 20px; font-variant-numeric: lining-nums; }
  .money { color: #f0cf86; }
  .stats > .floor { font-size: 14px; letter-spacing: .14em; text-transform: uppercase; }
  .buttons { flex: none; display: flex; align-items: center; gap: 16px; padding-top: 4px; }
  .items, .belt { display: flex; flex-wrap: wrap; align-content: flex-start; row-gap: 12px; column-gap: 8px; }
  .items { max-width: 520px; }
  .belt { flex: none; justify-content: flex-end; max-width: 326px; }
</style>
