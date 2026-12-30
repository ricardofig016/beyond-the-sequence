<script lang="ts">
  import type { CostProps } from '../../model.ts';

  /** The leaded window’s rose: six panes of spirit light in lead, gilt when the card is upgraded. */
  let { card, size }: CostProps = $props();
  const lead = $derived(card.upgraded ? '#eac15b' : '#17151a');
  const petals = [0, 60, 120, 180, 240, 300];
</script>

<span class="box" style:width="{size}px" style:height="{size}px">
  <div class="rose" class:broke={!card.affordable} style:--lead={lead} style:scale={size === 96 ? undefined : size / 96} title="Spirituality cost {card.cost}">
    <svg viewBox="-50 -50 100 100" aria-hidden="true">
      <circle r="47" fill="#17151a" />
      {#each petals as turn (turn)}
        <path transform="rotate({turn})" d="M-4 -20C-25 -26 -23 -45 3 -44C-9 -39 17 -36 17 -17C8 -25 3 -20 -4 -20Z" fill="#7bd6e8" stroke="#e5fbff" stroke-width="1" />
      {/each}
      <circle r="28" fill="#123349" stroke="var(--lead)" stroke-width="5" />
      <circle r="47" fill="none" stroke="var(--lead)" stroke-width="5" />
    </svg>
    <strong class:cheaper={card.cost < card.baseCost} class:dearer={card.cost > card.baseCost}>{card.cost}</strong>
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</span>

<style>
  .box { position: relative; display: block; flex: none; text-align: center; text-shadow: none; }
  .rose { position: absolute; left: 0; top: 0; color: #fff6e2; transform-origin: 0 0; width: 96px; height: 96px; filter: drop-shadow(0 4px 4px #000a); }
  .rose svg { width: 100%; height: 100%; }
  strong { position: absolute; inset: 0; display: grid; place-items: center; font: 700 39px/1 var(--font-display); color: #fff; text-shadow: 0 2px 4px #000; }
  .cheaper { color: #a9f39b; }
  .dearer { color: #ffd34d; }
  s { position: absolute; right: 0; bottom: 0; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #e8dfc8; color: #221418; border: 2px solid #17151a; font: 700 18px/1 var(--font-display); text-decoration-thickness: 3px; }
  .broke { filter: grayscale(1) brightness(.65) drop-shadow(0 4px 4px #000a); }
  .broke strong { color: #ff7468; }
</style>
