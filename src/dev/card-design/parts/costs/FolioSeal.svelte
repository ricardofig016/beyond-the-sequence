<script lang="ts">
  import type { CostProps } from '../../model.ts';

  /** The folio’s violet wax seal. It cracks when the card cannot be paid for and tags a changed cost. */
  let { card, size }: CostProps = $props();
  const costChange = $derived(card.cost < card.baseCost ? 'down' : card.cost > card.baseCost ? 'up' : '');
</script>

<span class="box" style:width="{size}px" style:height="{size}px">
  <div class="seal" class:broke={!card.affordable} style:scale={size === 92 ? undefined : size / 92} role="img" aria-label="Cost {card.cost} Spirituality{card.affordable ? '' : ', not enough'}">
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path class="wax" d="M50 3C62 2 66 11 76 13S95 22 93 35s7 20 2 31-15 10-20 19-16 14-28 11-21 1-30-9-3-16-10-26 0-18 2-29 11-10 18-18S39 4 50 3Z" />
      <circle cx="50" cy="50" r="32" />
      {#if !card.affordable}<path class="crack" d="M62 2L52 22 61 31M27 95L40 78 35 68" />{/if}
    </svg>
    <strong class={costChange}>{card.cost}</strong>
    {#if costChange}<span class="was">was {card.baseCost}</span>{/if}
  </div>
</span>

<style>
  .box { position: relative; display: block; flex: none; text-align: center; text-shadow: none; }
  .seal { position: absolute; left: 0; top: 0; color: #241810; transform-origin: 0 0; width: 92px; height: 92px; }
  .seal svg { display: block; overflow: visible; filter: drop-shadow(0 4px 4px rgb(0 0 0 / .6)); }
  .wax { fill: #53338c; stroke: #c6a8f5; stroke-width: 3; }
  circle { fill: #2b1750; stroke: #8f6fc8; stroke-width: 2; }
  strong { position: absolute; inset: 0; display: grid; place-items: center; font: 800 46px var(--font-display); color: #fff8ea; }
  strong.down { color: #a9f59a; }
  strong.up { color: #ffaaa0; }
  .broke .wax { fill: #4a4346; stroke: #e0564a; stroke-width: 5; }
  .broke circle { fill: #231a1c; stroke: #6d5558; }
  .broke strong { color: #ff7b6e; }
  .crack { fill: none; stroke: #120a0b; stroke-width: 5; }
  .was { position: absolute; left: 70px; top: 26px; padding: 0 8px; white-space: nowrap; background: #efe3c2; border: 2px solid #241810; border-radius: 4px; font: 700 23px/28px var(--font-display); color: #241810; }
</style>
