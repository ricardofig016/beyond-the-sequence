<script lang="ts">
  import type { CardModel } from '../../model.ts';

  /** Spirituality cost as a spirit flame. It gutters out to smoke when the card cannot be paid for. */
  let { card, size = 90, tone = 'teal' }: { card: CardModel; size?: number; tone?: 'teal' | 'violet' } = $props();
  const stops = $derived({ teal: ['#10262f', '#2d7480', '#a9ecdf', '#f4fff6'], violet: ['#1b0d31', '#5b348f', '#cbb0f6', '#fbf4ff'] }[tone]);
  const id = $props.id();
</script>

<svg viewBox="0 0 90 108" width={size} height={size * 1.2} class:out={!card.affordable} role="img" aria-label="{card.cost} Spirituality" style:--glow={tone === 'violet' ? '#a88be099' : '#7fe3d699'}>
  <defs>
    <radialGradient id="{id}-glow" cx="50%" cy="68%" r="62%">
      <stop offset="0" stop-color={stops[0]} />
      <stop offset=".5" stop-color={stops[1]} />
      <stop offset=".85" stop-color={stops[2]} />
      <stop offset="1" stop-color={stops[3]} />
    </radialGradient>
  </defs>
  <path class="body" fill="url(#{id}-glow)" stroke="#f0dca6" stroke-width="3" stroke-linejoin="round"
    d="M50 3C46 20 66 27 75 43C80 37 80 30 77 25C90 40 88 56 84 70C78 92 63 104 44 104C21 104 5 87 5 66C5 49 14 40 23 33C22 42 25 47 30 49C27 29 33 13 50 3Z" />
  <path fill="none" stroke="#e9fff5" stroke-width="2" opacity=".5" d="M16 68C16 88 30 97 44 97M50 14C45 27 53 34 62 43" />
  <text x="45" y="84" class:less={card.cost < card.baseCost} class:more={card.cost > card.baseCost}>{card.cost}</text>
</svg>

<style>
  svg { display: block; overflow: visible; filter: drop-shadow(0 0 7px var(--glow)) drop-shadow(0 4px 4px #000a); }
  text { font: 700 50px var(--font-display); text-anchor: middle; fill: #fff; stroke: #07141a; stroke-width: 7px; paint-order: stroke; font-variant-numeric: lining-nums; }
  .less { fill: #8dff9c; }
  .more { fill: #ffb05c; }
  .out { filter: drop-shadow(0 4px 4px #000a); }
  .out .body { filter: grayscale(1) brightness(.5); }
  .out text { fill: #ff6b60; }
</style>
