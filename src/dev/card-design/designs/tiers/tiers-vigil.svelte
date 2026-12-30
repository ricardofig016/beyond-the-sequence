<script lang="ts" module>
  export const meta = {
    title: 'The Vigil',
    kind: 'tier' as const,
    note: 'The candles of ritual magic on a wax seal. Lit candles count the step. The seal grows from a puddle of wax to an iron star, a thorned arch and at last wings of spirit fire.',
  };
</script>

<script lang="ts">
  import type { TierProps } from '../../model.ts';

  let { pathway, size = 72 }: TierProps = $props();
  const uid = $props.id();

  const seq = $derived(pathway.sequence);
  const tier = $derived(seq >= 8 ? 0 : seq >= 5 ? 1 : seq >= 3 ? 2 : 3);
  const step = $derived([9, 7, 4, 2][tier] - seq + 1);
  // Lit candles stand on the seal's upper rim and lean outwards.
  const angles = $derived([[0], [-25, 25], [-42, 0, 42]][step - 1]);
  const wax = $derived([
    ['#b8694a', '#5a2418'], ['#aeb6bd', '#3d454e'], ['#4a3f55', '#17121f'], ['#fbe6a6', '#8d611b'],
  ][tier]);

  const wing = 'M30 70C12 76 -8 66 -15 44L-2 50C-13 38 -16 24 -12 10L0 28C-4 14 0 2 8 -6C8 14 18 26 32 36Z';
</script>

<svg width={size} height={size} viewBox="-3 -9 106 118" role="img" aria-label="{pathway.name}, Sequence {seq}">
  <defs>
    <linearGradient id="{uid}-w" x1="0" y1="0" x2=".5" y2="1">
      <stop stop-color={wax[0]} /><stop offset="1" stop-color={wax[1]} />
    </linearGradient>
    <radialGradient id="{uid}-p" cx=".45" cy=".4" r=".7">
      <stop stop-color="#fbf3dc" /><stop offset="1" stop-color="#c9ae7c" />
    </radialGradient>
    <clipPath id="{uid}-c"><circle cx="50" cy="62" r="30" /></clipPath>
  </defs>

  {#if tier === 3}
    <g fill={pathway.color} stroke="#140c08" stroke-width="2.5" stroke-linejoin="round">
      <path d={wing} />
      <path d={wing} transform="matrix(-1 0 0 1 100 0)" />
    </g>
    <g fill="none" stroke="#fff5da" stroke-width="2" stroke-linecap="round" opacity=".85">
      <path d="M24 62C8 62 -4 52 -9 42M22 50C8 44 -5 30 -8 18M26 40C14 30 3 16 5 4" />
      <path d="M76 62C92 62 104 52 109 42M78 50C92 44 105 30 108 18M74 40C86 30 97 16 95 4" />
    </g>
  {/if}

  <g fill="url(#{uid}-w)" stroke="#140c08" stroke-width="2.5" stroke-linejoin="round">
    {#if tier === 0}
      <path d="M50 27C64 26 70 32 77 37C87 44 82 53 86 62C90 74 78 76 76 85C73 96 63 90 54 95C44 101 40 91 30 91C17 91 21 79 15 72C8 62 18 56 16 48C15 36 30 39 34 32C38 28 43 27 50 27Z" />
    {:else if tier === 1}
      <path d="M50 22L66 34L86 36L84 56L95 72L76 80L68 98L50 91L32 98L24 80L5 72L16 56L14 36L34 34Z" />
    {:else if tier === 2}
      <path d="M50 6C62 24 88 28 89 48L108 34L101 62L110 72L91 76C88 84 82 90 74 93L79 107L63 97L50 108L37 97L21 107L26 93C18 90 12 84 9 76L-10 72L-1 62L-8 34L11 48C12 28 38 24 50 6Z" />
    {:else}
      <circle cx="50" cy="62" r="39" />
      <path d="M35 96L41 110L50 102L59 110L65 96Z" />
    {/if}
  </g>

  {#if tier === 2}
    <path d="M50 13C62 28 80 31 84 45M16 45C20 31 38 28 50 13M89 55L102 44M11 55L-2 44M25 89Q50 108 75 89" fill="none" stroke="#d9c8f0" stroke-width="4" stroke-linecap="round" />
  {/if}

  <circle cx="50" cy="62" r="33" fill={pathway.color} stroke="#140c08" stroke-width="2.5" />
  <circle cx="50" cy="62" r="27" fill="url(#{uid}-p)" stroke="#140c08" stroke-width="1.5" />
  <image href={pathway.symbol.line} x="2" y="14" width="96" height="96" clip-path="url(#{uid}-c)" />

  {#each angles as angle (angle)}
    <g transform="rotate({angle} 50 62)" stroke="#140c08" stroke-width="2" stroke-linejoin="round">
      <path d="M44 35V20Q47 23 50 20Q53 18 56 21V35Q50 39 44 35Z" fill="#f1e2bd" />
      <path d="M50 -10C54 0 62 5 61 13C60 23 40 23 39 13C38 5 48 1 50 -10Z" fill={pathway.color} />
      <path d="M50 5C52 9 55 11 54 14C53 19 47 19 46 14C46 11 49 9 50 5Z" fill="#fffbe8" stroke="none" />
    </g>
  {/each}

  {#if seq === 1}
    <!-- The last candle of the Angel: a crown of light below the seal. -->
    <path d="M50 80L55 91L68 94L55 98L50 112L45 98L32 94L45 91Z" fill="#fffbe8" stroke="#140c08" stroke-width="2.5" stroke-linejoin="round" />
  {/if}
</svg>

<style>
  svg { display: block; overflow: visible; }
</style>
