<script lang="ts" module>
  export const meta = { title: 'Book spine II' };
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
  <aside>
    <SequenceCrest pathway={hud.pathway} size={68} />
    <div class="title m-plate m-stamp" data-tip="{hud.pathway.name} · Sequence {hud.pathway.sequence}: {hud.pathway.sequenceName}">
      <strong>{hud.pathway.name}</strong>
      <em>{hud.pathway.sequence} · {hud.pathway.sequenceName}</em>
    </div>
    <parts.Convergence value={hud.convergence} size={40} />
    <i class="band"></i>
    <parts.Vitals {hud} layout="column" icon={parts.stabilityIcon} />
    <i class="band"></i>
    <span class="money m-stamp" data-tip="Money · {hud.money}"><Coins size={17} /><Count value={hud.money} /></span>
    <span class="floor m-stamp" data-tip="Floor {hud.floor}"><small>Floor</small><Count value={hud.floor} /></span>
    <div class="foot">
      <parts.Deck {hud} onclick={onDeck} />
      <parts.Settings onclick={onSettings} />
    </div>
  </aside>
  <div class="items">
    {#each hud.items as item (item.id)}<parts.Item {item} />{/each}
  </div>
  <div class="belt">
    {#each hud.consumables as item (item.id)}<parts.Item {item} />{/each}
  </div>
</div>

<style>
  .hud { position: absolute; inset: 0; pointer-events: none; color: #e8dab8; font: 17px var(--font-display); container: spine / size; }
  /* A rounded leather spine: grained, shaded at both joints and lit along the crown. */
  aside { --leather: oklch(from var(--way) .25 min(c, .06) h); position: absolute; inset: 0 auto 0 0; display: flex; flex-direction: column; align-items: center; gap: 7px; width: 108px; padding: 30px 0 30px; background: linear-gradient(90deg, #000c, #0002 14%, #ffffff14 38%, #fff0 55%, #0007 86%, #000d 93%, #ffffff12), linear-gradient(oklch(from var(--leather) l c h / .82) 0 0), var(--grain), var(--leather); box-shadow: 10px 0 26px #000c; pointer-events: auto; }
  aside > :global(*) { flex-shrink: 0; }
  /* Brass fittings at head and foot. */
  aside::before, aside::after { content: ''; position: absolute; inset-inline: -1px -3px; height: 17px; background: radial-gradient(circle at 12px 50%, #f8e2a6 0 2px, #4d3617 3.5px, #0000 4px), radial-gradient(circle at calc(100% - 14px) 50%, #f8e2a6 0 2px, #4d3617 3.5px, #0000 4px), linear-gradient(90deg, #0008, #0000 20% 35%, #ffffff55 42%, #0000 54%, #0009), var(--brass-rod); box-shadow: 0 0 0 1px #0b0709, 0 3px 6px #000b; }
  aside::before { top: 0; }
  aside::after { bottom: 0; }
  .title { display: grid; justify-items: center; align-content: center; width: 100px; min-height: 52px; line-height: 1.15; text-align: center; }
  strong { font-size: 11px; letter-spacing: .03em; text-wrap: balance; color: oklch(from var(--way) .86 min(c, .1) h); }
  em { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; font: italic 13px/1.1 var(--font-body); color: #d9cbac; text-wrap: balance; }
  /* Raised cords under the leather, each tooled with two gilt fillets. */
  .band { position: relative; align-self: stretch; height: 11px; background: linear-gradient(#ffffff2e, #ffffff0a 35%, #0009); box-shadow: 0 4px 6px #000a, 0 -1px 2px #0007; }
  .band::before, .band::after { content: ''; position: absolute; inset-inline: 0; height: 2px; background: linear-gradient(90deg, #0000, #8d6a32 12%, #f6dc9a 40%, #a98240 62%, #6d4f23 88%, #0000); }
  .band::before { top: -5px; }
  .band::after { bottom: -5px; }
  .money, .floor { display: flex; align-items: center; gap: 5px; font-variant-numeric: lining-nums; }
  .money { color: #f0cf86; line-height: 20px; }
  .floor { flex-direction: column; gap: 1px; font-size: 20px; line-height: 1; }
  small { font-size: 9px; letter-spacing: .18em; margin-right: -.18em; text-transform: uppercase; color: #d9c08a; }
  .foot { display: flex; flex-direction: column; align-items: center; gap: 8px; margin-top: auto; }
  .items, .belt { position: absolute; top: 18px; display: flex; flex-wrap: wrap; align-content: flex-start; gap: 14px 8px; }
  .items { left: 130px; max-width: 52%; }
  .belt { right: 18px; justify-content: flex-end; max-width: 26%; }
  @container spine (max-height: 600px) {
    aside { gap: 5px; padding-block: 24px 22px; --tube-height: 66px; }
    em { display: none; }
    .title { min-height: 34px; }
    .foot { flex-direction: row; gap: 5px; }
  }
</style>
