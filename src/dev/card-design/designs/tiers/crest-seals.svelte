<script lang="ts" module>
  export const meta = { title: 'Star seals', kind: 'tier' as const };
</script>

<script lang="ts">
  import type { TierProps } from '../../model.ts';

  let { pathway, size }: TierProps = $props();
  const uid = $props.id();

  const tier = $derived(pathway.sequence >= 8 ? 0 : pathway.sequence >= 5 ? 1 : pathway.sequence >= 3 ? 2 : 3);
  const marks = $derived([9, 7, 4, 2][tier] - pathway.sequence + 1);
  const metal = $derived([
    ['#bbb4ab', '#59524d'], ['#f4f7fa', '#76818d'], ['#ffe7a0', '#9a6a1c'], ['#fff6cf', '#c08a24'],
  ][tier]);

  const at = (turn: number, r: number) =>
    `${(50 + Math.sin(turn * 2 * Math.PI) * r).toFixed(1)} ${(50 - Math.cos(turn * 2 * Math.PI) * r).toFixed(1)}`;
  // A circle, one triangle, two interlocked, and at last the six-pointed star closed in its ritual circle.
  const poly = (turns: number[], r: number) => `M${turns.map((turn) => at(turn, r)).join('L')}Z`;
  const ring = (r: number) => `M50 ${50 - r}a${r} ${r} 0 1 1-.1 0Z`;
  const up = [0, 1 / 3, 2 / 3];
  const down = up.map((turn) => turn + 1 / 2);
  const outline = $derived([
    ring(40),
    poly(up, 64),
    poly(up, 60) + poly(down, 60),
    ring(59) + poly(up, 59) + poly(down, 59),
  ][tier]);
</script>

<svg width={size} height={size} viewBox="0 0 100 100" aria-label="{pathway.name}, Sequence {pathway.sequence}" role="img">
  <defs>
    <linearGradient id="{uid}-m" x1="0" y1="0" x2=".6" y2="1">
      <stop stop-color={metal[0]} /><stop offset="1" stop-color={metal[1]} />
    </linearGradient>
    <radialGradient id="{uid}-h"><stop offset=".3" stop-color={pathway.color} stop-opacity=".65" /><stop offset="1" stop-color={pathway.color} stop-opacity=".12" /></radialGradient>
    <clipPath id="{uid}-c"><circle cx="50" cy="50" r="30" /></clipPath>
  </defs>
  <g fill="#1b141d" stroke-linejoin="round">
    <path d={outline} stroke="#120c08" stroke-width="13" />
    <path d={outline} fill="none" stroke="url(#{uid}-m)" stroke-width="8" />
  </g>
  <circle cx="50" cy="50" r="35" fill="url(#{uid}-m)" stroke="#120c08" stroke-width="2.5" />
  <circle cx="50" cy="50" r="30" fill="#140e12" />
  <circle cx="50" cy="50" r="30" fill="url(#{uid}-h)" />
  <image href={pathway.symbol.color} x="17.5" y="17.5" width="65" height="65" clip-path="url(#{uid}-c)" />
  {#if pathway.sequence === 1}
    <path d="M31 6L26-24L40-11L50-31L60-11L74-24L69 6Q50-4 31 6Z" fill="url(#{uid}-m)" stroke="#120c08" stroke-width="2.5" stroke-linejoin="round" />
  {/if}
  <g fill={tier < 2 ? metal[0] : '#fff'} stroke="#120c08" stroke-width="3">
    {#each { length: marks } as _, i (i)}
      <circle cx={50 + (i - (marks - 1) / 2) * 19} cy="90" r="8.5" />
    {/each}
  </g>
</svg>

<style>
  svg { display: block; overflow: visible; }
</style>
