<script lang="ts">
  import type { CostProps } from '../../model.ts';

  /** The case file’s wax seal, ringed by spirit threads. */
  let { card, size }: CostProps = $props();
</script>

<span class="box" style:width="{size}px" style:height="{size}px">
  <div class="seal" class:broke={!card.affordable} style:scale={size === 94 ? undefined : size / 94} title="Spirituality cost {card.cost}">
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 3C62 1 66 11 77 13C89 16 86 29 93 37C101 47 93 55 95 65C96 77 84 77 78 85C70 95 60 90 50 97C39 101 33 90 23 88C11 85 14 73 7 65C-1 55 7 47 6 37C5 25 16 24 22 15C30 5 40 7 50 3Z" fill="#8c1f1a" stroke="#3b0907" stroke-width="3" />
      <circle cx="50" cy="50" r="33" fill="#a52b21" stroke="#4e0d09" stroke-width="3" />
      <!-- Spirit threads coiling off the seal. -->
      <path d="M22 55C12 30 38 12 58 20C45 20 30 28 32 42M79 43C90 68 64 89 43 81C57 80 70 72 68 58" fill="none" stroke="#f0b7a0" stroke-width="2.500" stroke-linecap="round" opacity=".65" />
    </svg>
    <strong class:cheaper={card.cost < card.baseCost} class:dearer={card.cost > card.baseCost}>{card.cost}</strong>
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</span>

<style>
  .box { position: relative; display: block; flex: none; text-align: center; text-shadow: none; }
  .seal { position: absolute; left: 0; top: 0; color: #27170c; transform-origin: 0 0; width: 94px; height: 94px; filter: drop-shadow(0 4px 3px rgb(0 0 0 / .55)); }
  .seal svg { width: 100%; height: 100%; }
  strong { position: absolute; inset: 0; display: grid; place-items: center; font: 700 45px/1 var(--font-display); color: #ffefd2; text-shadow: 0 2px 2px #2b0302, 0 0 8px #2b0302; }
  .cheaper { color: #a9f39b; }
  .dearer { color: #ffd34d; }
  s { position: absolute; right: -2px; bottom: 2px; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #ecdfbd; border: 2px solid #3b0907; font: 700 18px/1 var(--font-display); text-decoration-thickness: 3px; }
  .broke { filter: grayscale(1) brightness(.75) drop-shadow(0 4px 3px rgb(0 0 0 / .55)); }
  .broke strong { color: #ff6b5e; }
</style>
