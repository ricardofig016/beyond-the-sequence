<script lang="ts" module>
  export const meta = { title: 'Moon and sun', kind: 'tier' as const };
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
  // Engraved alchemy: the plain disc, the silver moon, the gold sun, the winged sun.
  // Straight and flaming rays alternate, as on old woodcut suns.
  const sun = `M${Array.from({ length: 8 }, (_, i) => {
    const t = i / 8;
    return i % 2
      ? `${at(t - .055, 39)}Q${at(t - .045, 53)} ${at(t + .045, 62)}Q${at(t - .012, 49)} ${at(t + .055, 39)}`
      : `${at(t - .055, 39)}L${at(t, 66)}L${at(t + .055, 39)}`;
  }).join('L')}Z`;
  // A winged disc: long level pinions, cut in three straight steps.
  const wing = 'M24 27L-18 23Q-19 35-6 39H-11Q-11 51 3 54H0Q1 66 22 70Z';
</script>

<svg width={size} height={size} viewBox="0 0 100 100" aria-label="{pathway.name}, Sequence {pathway.sequence}" role="img">
  <defs>
    <linearGradient id="{uid}-m" x1="0" y1="0" x2=".6" y2="1">
      <stop stop-color={metal[0]} /><stop offset="1" stop-color={metal[1]} />
    </linearGradient>
    <radialGradient id="{uid}-h"><stop offset=".3" stop-color={pathway.color} stop-opacity=".65" /><stop offset="1" stop-color={pathway.color} stop-opacity=".12" /></radialGradient>
    <clipPath id="{uid}-c"><circle cx="50" cy="50" r="34" /></clipPath>
  </defs>
  <g fill="url(#{uid}-m)" stroke="#120c08" stroke-width="2.5" stroke-linejoin="round">
    {#if tier === 0}
      <circle cx="50" cy="50" r="42" />
    {:else if tier === 1}
      <path d="M17-3C-18 22-9 101 50 101C109 101 118 22 83-3C97 29 89 47 74 55H26C11 47 3 29 17-3Z" />
    {:else if tier === 2}
      <path d={sun} />
      <circle cx="50" cy="50" r="42" />
    {:else}
      <path d={wing} />
      <path d={wing} transform="matrix(-1 0 0 1 100 0)" />
      {#if pathway.sequence === 1}
        <path d="M30 16L23-13L40 0L50-19L60 0L77-13L70 16Z" />
      {/if}
      <circle cx="50" cy="50" r="42" />
    {/if}
  </g>
  <circle cx="50" cy="50" r="38" fill="none" stroke="#120c08" stroke-opacity=".55" stroke-width="1.5" />
  <circle cx="50" cy="50" r="34" fill="#140e12" />
  <circle cx="50" cy="50" r="34" fill="url(#{uid}-h)" />
  <image href={pathway.symbol.color} x="13" y="13" width="74" height="74" clip-path="url(#{uid}-c)" />
  <g fill={metal[0]} stroke="#120c08" stroke-width="2.5" stroke-linejoin="round">
    {#each { length: marks } as _, i (i)}
      <path transform="translate({50 + (i - (marks - 1) / 2) * 20} 90)" d="M0-12Q2-2 11 0Q2 2 0 12Q-2 2-11 0Q-2-2 0-12Z" />
    {/each}
  </g>
</svg>

<style>
  svg { display: block; overflow: visible; }
</style>
