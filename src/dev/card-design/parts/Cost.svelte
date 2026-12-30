<script lang="ts">
  import type { CardModel } from '../model.ts';

  export type CostVariant = 'flame' | 'eye' | 'cogitation' | 'threads';

  let { card, variant = 'flame', size = 96 }: { card: CardModel; variant?: CostVariant; size?: number } = $props();
  const id = $props.id();
  const tone = $derived(!card.affordable ? '#ff6b60' : card.cost < card.baseCost ? '#b9f5a8' : card.cost > card.baseCost ? '#ffb05c' : '#fff6e4');
</script>

<svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="Cost {card.cost} Spirituality" class:out={!card.affordable}>
  <defs>
    <radialGradient id="{id}-glow" cx=".5" cy=".55" r=".55">
      <stop offset="0" stop-color="#fbf4ff" /><stop offset=".35" stop-color="#b794f0" />
      <stop offset=".75" stop-color="#4b2a7d" /><stop offset="1" stop-color="#160b2a" />
    </radialGradient>
    <linearGradient id="{id}-brass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f6dfa0" /><stop offset=".5" stop-color="#9a7436" /><stop offset="1" stop-color="#e3c47d" />
    </linearGradient>
  </defs>

  <g class="emblem">
  {#if variant === 'flame'}
    <!-- A ritual candle's flame: spirituality is what a ritual burns. -->
    <path d="M50 2C58 18 84 34 84 60C84 81 69 96 50 96S16 81 16 60C16 46 24 37 33 29C32 40 36 45 41 46C36 29 42 15 50 2Z" fill="url(#{id}-glow)" stroke="url(#{id}-brass)" stroke-width="3.5" />
    <path d="M50 30C62 46 72 52 72 66C72 79 62 87 50 87S28 79 28 66C28 56 38 50 50 30Z" fill="#1b0d31" opacity=".72" />
  {:else if variant === 'eye'}
    <!-- Spirit Vision, set in an astrological dial. -->
    <circle cx="50" cy="50" r="46" fill="#140c22" stroke="url(#{id}-brass)" stroke-width="4" />
    {#each Array(24) as _, i (i)}<path d="M50 7V{i % 3 ? 11 : 15}" stroke="#d9bd7a" stroke-width="1.5" transform="rotate({i * 15} 50 50)" />{/each}
    <path d="M13 50Q50 12 87 50Q50 88 13 50Z" fill="url(#{id}-glow)" stroke="#e9d29a" stroke-width="2" />
    <circle cx="50" cy="50" r="19" fill="#1b0d31" />
  {:else if variant === 'cogitation'}
    <!-- Cogitation: the mind stills around one imagined sphere of light. -->
    <circle cx="50" cy="50" r="33" fill="url(#{id}-glow)" />
    <g fill="none" stroke="url(#{id}-brass)" stroke-width="2.5">
      <ellipse cx="50" cy="50" rx="47" ry="18" transform="rotate(-24 50 50)" />
      <ellipse cx="50" cy="50" rx="47" ry="18" transform="rotate(58 50 50)" opacity=".7" />
      <circle cx="50" cy="50" r="34" />
    </g>
    <circle cx="50" cy="50" r="20" fill="#1b0d31" opacity=".7" />
  {:else}
    <!-- Spirit Body Threads: thin dark lines running out from the Spirit Body. -->
    <g stroke="#0b0610" stroke-width="2.5" fill="none">
      {#each Array(11) as _, i (i)}<path d="M50 50Q{i % 2 ? 62 : 38} 24 50 0" transform="rotate({i * 33} 50 50)" />{/each}
    </g>
    <path d="M50 12L82 30V70L50 88L18 70V30Z" fill="url(#{id}-glow)" stroke="url(#{id}-brass)" stroke-width="3" />
    <circle cx="50" cy="50" r="20" fill="#1b0d31" opacity=".72" />
  {/if}
  </g>

  <text x="50" y={variant === 'flame' ? 66 : 51} text-anchor="middle" dominant-baseline="central" fill={tone}
    stroke="#12081f" stroke-width="5" paint-order="stroke" style="font: 700 {card.cost > 9 ? 32 : 40}px var(--font-display)">{card.cost}</text>
</svg>

<style>
  svg { display: block; flex: none; overflow: visible; filter: drop-shadow(0 4px 5px rgb(0 0 0 / .65)) drop-shadow(0 0 8px rgb(168 139 224 / .5)); }
  .out { filter: drop-shadow(0 4px 5px rgb(0 0 0 / .65)); }
  .out .emblem { filter: grayscale(1) brightness(.55); }
</style>
