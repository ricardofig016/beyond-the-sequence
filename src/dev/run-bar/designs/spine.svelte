<script lang="ts" module>
  export const meta = { title: 'Book spine' };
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
    <SequenceCrest pathway={hud.pathway} size={66} />
    <div class="title" data-tip="{hud.pathway.name} · Sequence {hud.pathway.sequence}: {hud.pathway.sequenceName}">
      <strong>{hud.pathway.name}</strong>
      <em>{hud.pathway.sequence} · {hud.pathway.sequenceName}</em>
    </div>
    <parts.Convergence value={hud.convergence} size={44} />
    <i class="band"></i>
    <parts.Vitals {hud} layout="column" icon={parts.stabilityIcon} />
    <i class="band"></i>
    <span class="money" data-tip="Money · {hud.money}"><Coins size={17} /><Count value={hud.money} /></span>
    <span class="floor" data-tip="Floor {hud.floor}"><small>Floor</small><Count value={hud.floor} /></span>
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

  /* The spine is bound in leather of the pathway's colour, with a gilt rule at the head and the tail. */
  aside { --leather: oklch(from var(--way) .23 min(c, .045) h); position: absolute; inset: 0 auto 0 0; display: flex; flex-direction: column; align-items: center; gap: 8px; width: 98px; padding: 17px 0 14px; background: linear-gradient(90deg, #0007, #fff0 30%, #ffffff0d 45%, #fff0 62%, #0006), linear-gradient(var(--leather), #191218 38%, #191218 72%, var(--leather)); border-right: 2px solid #c9a45c; box-shadow: 3px 0 0 #150f15, 4px 0 0 #c9a45c77, 10px 0 24px #000b; pointer-events: auto; }
  aside::before, aside::after { content: ''; position: absolute; inset-inline: 0; height: 2px; border-block: 1px solid #c9a45c99; pointer-events: none; }
  aside::before { top: 3px; }
  aside::after { bottom: 3px; }
  aside > :global(*) { flex-shrink: 0; }

  .title { display: grid; justify-items: center; width: 90px; margin-top: -1px; line-height: 1.15; text-align: center; text-shadow: 0 1px 3px #000; }
  strong { font-size: 12px; letter-spacing: .04em; color: oklch(from var(--way) .84 min(c, .1) h); text-wrap: balance; }
  em { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; font: italic 13px/1.15 var(--font-body); color: #c6b89e; text-wrap: balance; }

  /* Raised bands, as on a bound book. */
  .band { align-self: stretch; height: 7px; border-block: 1px solid #c9a45c80; background: linear-gradient(#ffffff05, #ffffff1f 40%, #0009); box-shadow: 0 2px 4px #0009; }

  .money, .floor { display: flex; align-items: center; gap: 5px; font-variant-numeric: lining-nums; transition: filter .15s; }
  .money:hover, .floor:hover { filter: brightness(1.3); }
  .money { color: #e3c15a; line-height: 22px; }
  .floor { flex-direction: column; gap: 1px; font-size: 20px; line-height: 1; }
  small { font-size: 9px; letter-spacing: .18em; margin-right: -.18em; text-transform: uppercase; color: #c6b89e; }
  .foot { display: flex; flex-direction: column; align-items: center; gap: 10px; margin-top: auto; }

  /* Both inventories hang from the same line and keep the same spacing. Row gaps leave room for the use diamonds. */
  .items, .belt { position: absolute; top: 18px; display: flex; flex-wrap: wrap; align-content: flex-start; gap: 14px 11px; }
  .items { left: 120px; max-width: 52%; }
  .belt { right: 18px; justify-content: flex-end; max-width: 26%; }

  /* Short screens: the sequence name moves to the tooltip and the two buttons share a row. */
  @container spine (max-height: 580px) {
    aside { gap: 6px; padding-block: 14px 11px; }
    em { display: none; }
    .foot { flex-direction: row; gap: 5px; }
  }

  @media (prefers-reduced-motion: no-preference) {
    .items > :global(*), .belt > :global(*) { animation: arrive .28s cubic-bezier(.2, .8, .25, 1.4) backwards; }
  }
  @keyframes arrive { from { opacity: 0; scale: .5; } }
</style>
