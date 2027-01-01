<script lang="ts" module>
  export const meta = { title: 'Pennant' };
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
    <div class="cloth">
      <!-- The Sequence 1 emblem carries a halo and wings far above itself, so it hangs lower and a little smaller. -->
      <div class="crest" class:saint={hud.pathway.sequence === 1}>
        <SequenceCrest pathway={hud.pathway} size={hud.pathway.sequence === 1 ? 68 : 76} />
      </div>
      <strong>{hud.pathway.name}</strong>
      <span>{hud.pathway.sequenceName}</span>
      <hr />
      <div class="convergence"><parts.Convergence value={hud.convergence} size={36} /></div>
    </div>
  </div>

  <div class="field">
    <div class="top">
      <div class="stats">
        <parts.Vitals {hud} icon={parts.stabilityIcon} />
        <span class="money" data-tip="Money · {hud.money}"><Coins size={20} /><Count value={hud.money} /></span>
        <span class="floor" data-tip="Floor {hud.floor}">Floor <Count value={hud.floor} /></span>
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
  .hud { position: absolute; inset: 0; pointer-events: none; color: #e8dab8; font: 18px var(--font-display); text-shadow: 0 1px 4px #000; }

  /* The banner: a brass rod with diamond finials, the cloth, and a drop at its point. */
  .banner { position: absolute; left: 26px; top: 0; width: 132px; filter: drop-shadow(0 8px 10px #000c); pointer-events: auto; }
  .banner::before { content: ''; position: absolute; left: -8px; right: -8px; top: 0; height: 9px; background: linear-gradient(#f0cf86, #7d5f2a); border-radius: 0 0 5px 5px; z-index: 1; }
  .banner::after { content: ''; position: absolute; left: 50%; bottom: -5px; width: 8px; height: 8px; margin-left: -4px; rotate: 45deg; background: linear-gradient(135deg, #f0cf86, #7d5f2a); }
  .cloth { --point: polygon(0 0, 100% 0, 100% calc(100% - 34px), 50% 100%, 0 calc(100% - 34px)); position: relative; isolation: isolate; display: grid; justify-items: center; gap: 2px; padding: 22px 8px 44px; text-align: center; background: #c9a45c; clip-path: var(--point); transform-origin: 50% 0; }
  .cloth::before { content: ''; position: absolute; inset: 0 3px 4px; z-index: -1; background: linear-gradient(90deg, #0007, transparent 25%, #fff1 45%, transparent 65%, #0008), oklch(from var(--way) .28 min(c, .1) h); clip-path: var(--point); }
  /* A second, fine line of gold thread just inside the hem. */
  .cloth::after { content: ''; position: absolute; inset: 0 7px 10px; z-index: -1; background: #f0cf8655; clip-path: polygon(0 0, 1px 0, 1px calc(100% - 31px), 50% calc(100% - 1.5px), calc(100% - 1px) calc(100% - 31px), calc(100% - 1px) 0, 100% 0, 100% calc(100% - 30px), 50% 100%, 0 calc(100% - 30px)); }
  .crest { display: grid; place-items: center; height: 82px; }
  .crest.saint { height: 96px; padding-top: 16px; }
  strong { margin-top: 6px; font-size: 13px; line-height: 1.35; letter-spacing: .08em; text-wrap: balance; }
  .cloth span { font: italic 16px/1.15 var(--font-body); color: #d9cbac; text-wrap: balance; }
  hr { width: 64px; height: 1px; margin: 7px 0 5px; border: 0; background: linear-gradient(90deg, transparent, #f0cf86aa, transparent); }
  .convergence { display: grid; place-items: center; min-height: 40px; }
  @media (prefers-reduced-motion: no-preference) {
    .banner:hover .cloth { animation: sway 1.1s ease-in-out; }
    @keyframes sway { 25% { rotate: 1.2deg; } 55% { rotate: -.8deg; } 80% { rotate: .3deg; } }
  }

  /* Two rows shared by both sides: numbers level with the buttons, items level with consumables. */
  .field { position: absolute; left: 170px; right: 18px; top: 10px; display: grid; gap: 12px; }
  .top, .held { display: flex; justify-content: space-between; gap: 24px; }
  .top { min-height: 56px; }
  .held { align-items: flex-start; }
  .stats, .buttons { display: flex; align-items: center; }
  /* A dark wash behind each top cluster keeps it readable over the moon and fades before the middle. */
  .stats { flex-wrap: wrap; gap: 6px 22px; padding: 0 48px 0 16px; background: linear-gradient(90deg, #0d090de0 70%, transparent); border-image: linear-gradient(90deg, #c9a45c88 40%, transparent) 0 0 1 / 0 0 1px; border-style: solid; border-width: 0 0 1px; }
  .buttons { flex: none; gap: 16px; padding-left: 40px; background: linear-gradient(270deg, #0d090de0 60%, transparent); border: 0 solid; border-bottom-width: 1px; border-image: linear-gradient(270deg, #c9a45c88 40%, transparent) 0 0 1 / 0 0 1px; }
  .stats > span { display: flex; align-items: center; gap: 6px; font-size: 21px; pointer-events: auto; transition: filter .15s; }
  .stats > span:hover { filter: brightness(1.3); }
  .money { color: #e3c15a; }
  .stats > .floor { font-size: 15px; letter-spacing: .12em; text-transform: uppercase; color: #d9cbac; border-left: 1px solid #c9a45c66; padding-left: 22px; }
  .items, .belt { display: flex; flex-wrap: wrap; align-content: flex-start; row-gap: 12px; column-gap: 10px; }
  .items { max-width: 566px; padding-left: 16px; }
  .belt { flex: none; justify-content: flex-end; max-width: 326px; }
</style>
