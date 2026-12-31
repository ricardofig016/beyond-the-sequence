<script lang="ts">
  import type { CardModel } from './model.ts';

  /** Spirituality cost as a spirit flame. It gutters out to smoke when the card cannot be paid for. */
  /** `size` is the height. `pathway` tints the flame with the run's pathway, whatever pathway the card shows.
   *  `dark` does too, in the deep shades and gold of the card's back. */
  let { card, size = 92, tone = 'teal' }: { card: CardModel; size?: number; tone?: 'teal' | 'pathway' | 'dark' } = $props();
  const dark = $derived(tone === 'dark');
  const color = $derived(tone !== 'teal' ? (card.run?.color ?? '#8b8682') : undefined);
  const mix = (share: number, base: string) => `color-mix(in srgb, ${color} ${share}%, ${base})`;
  const stops = $derived(dark
    ? [['.56', '.13'], ['.42', '.12'], ['.27', '.09'], ['.19', '.06']].map(([l, c]) => `oklch(from ${color} ${l} min(calc(c * 1.4), ${c}) h)`)
    : color
    ? [mix(22, '#0b0710'), mix(62, '#150c22'), mix(78, '#fff'), mix(14, '#fff')]
    : tone === 'teal' ? ['#10262f', '#2d7480', '#a9ecdf', '#f4fff6'] : ['#1b0d31', '#5b348f', '#cbb0f6', '#fbf4ff']);
  const id = $props.id();
</script>

<svg viewBox="0 0 90 108" width={size * 5 / 6} height={size} class:dark class:out={!card.affordable} role="img" aria-label="{card.cost} Spirituality" style:--glow={dark ? mix(30, 'transparent') : color ? mix(60, 'transparent') : tone === 'teal' ? '#7fe3d699' : '#a88be099'}>
  <defs>
    <linearGradient id="{id}-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#8d6a32" /><stop offset=".32" stop-color="#f6dc9a" /><stop offset=".5" stop-color="#a98240" /><stop offset=".72" stop-color="#eecf88" /><stop offset="1" stop-color="#7d5c2a" />
    </linearGradient>
    <radialGradient id="{id}-glow" cx="50%" cy="68%" r="62%">
      <stop offset="0" style:stop-color={stops[0]} />
      <stop offset=".5" style:stop-color={stops[1]} />
      <stop offset=".85" style:stop-color={stops[2]} />
      <stop offset="1" style:stop-color={stops[3]} />
    </radialGradient>
  </defs>
  <path class="body" fill="url(#{id}-glow)" stroke={dark ? `url(#${id}-gold)` : '#f0dca6'} stroke-width={dark ? 4 : 3} stroke-linejoin="round"
    d="M50 3C46 20 66 27 75 43C80 37 80 30 77 25C90 40 88 56 84 70C78 92 63 104 44 104C21 104 5 87 5 66C5 49 14 40 23 33C22 42 25 47 30 49C27 29 33 13 50 3Z" />
  <path class="shine" fill="none" stroke="#e9fff5" stroke-width="2" opacity=".5" d="M16 68C16 88 30 97 44 97M50 14C45 27 53 34 62 43" />
  <text x="45" y="84" class:less={card.cost < card.baseCost} class:more={card.cost > card.baseCost}>{card.cost}</text>
</svg>

<style>
  svg { display: block; overflow: visible; filter: drop-shadow(0 0 7px var(--glow)) drop-shadow(0 4px 4px #000a); }
  text { font: 700 50px var(--font-display); text-anchor: middle; fill: #fff; stroke: #07141a; stroke-width: 7px; paint-order: stroke; font-variant-numeric: lining-nums; }
  .dark text { fill: #f1e4c2; }
  .dark .shine { opacity: .16; }
  .less, .dark .less { fill: #8dff9c; }
  .more, .dark .more { fill: #ffb05c; }
  .out { filter: drop-shadow(0 4px 4px #000a); }
  .out .body { filter: grayscale(1) brightness(.5); }
  .out text, .dark.out text { fill: #ff6b60; }
</style>
