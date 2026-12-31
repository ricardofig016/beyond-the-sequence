<script lang="ts" module>
  export const meta = { title: 'Moon and sun', kind: 'tier' as const };
</script>

<script lang="ts">
  import type { TierProps } from '../../model.ts';
  import { tierPaint } from '../../parts/metals.ts';
  import Frame from '../../parts/identity/identity-Frame.svelte';

  let { pathway, size, metal = 'silver' }: TierProps = $props();
  const uid = $props.id();

  const tier = $derived(pathway.sequence >= 8 ? 0 : pathway.sequence >= 5 ? 1 : pathway.sequence >= 3 ? 2 : 3);
  const marks = $derived([9, 7, 4, 2][tier] - pathway.sequence + 1);
  const paint = $derived(tierPaint(metal, tier, pathway.color));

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
    <radialGradient id="{uid}-h"><stop offset=".3" stop-color={pathway.color} stop-opacity=".65" /><stop offset="1" stop-color={pathway.color} stop-opacity=".12" /></radialGradient>
    <clipPath id="{uid}-c"><circle cx="50" cy="50" r="34" /></clipPath>
  </defs>
  {#if pathway.sequence === 1}
    <!-- The corona of an eclipse: a thin ring and its rays. -->
    <circle cx="50" cy="22" r="37" fill="none" style:stroke={paint.halo} stroke-width="17" opacity=".2" />
    <g stroke="#120c08" stroke-linejoin="round">
      <path d="M50-33L54-17H46ZM77-25L72-9L65-14ZM23-25L35-14L28-9ZM96-6L84 6L80-2ZM4-6L20-2L16 6Z" style:fill={paint.halo} stroke-width="2.5" />
      <circle cx="50" cy="22" r="37" fill="none" stroke-width="10" />
      <circle cx="50" cy="22" r="37" fill="none" style:stroke={paint.halo} stroke-width="5.5" />
    </g>
  {/if}
  <Frame {uid} {paint}>
    {#snippet shape()}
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
        <circle cx="50" cy="50" r="42" />
      {/if}
    {/snippet}
  </Frame>
  <circle cx="50" cy="50" r="38" fill="none" stroke="#120c08" stroke-opacity=".55" stroke-width="1.5" />
  <circle cx="50" cy="50" r="34" fill="#140e12" />
  <circle cx="50" cy="50" r="34" fill="url(#{uid}-h)" />
  <image href={pathway.symbol.color} x="13" y="13" width="74" height="74" clip-path="url(#{uid}-c)" />
  {#if paint.collar}<circle cx="50" cy="50" r="35" fill="none" style:stroke={paint.collar.color} stroke-width={paint.collar.width} />{/if}
  <g style:fill={paint.mark} stroke="#120c08" stroke-width="2.5" stroke-linejoin="round">
    {#each { length: marks } as _, i (i)}
      <path transform="translate({50 + (i - (marks - 1) / 2) * 20} 90)" d="M0-12Q2-2 11 0Q2 2 0 12Q-2 2-11 0Q-2-2 0-12Z" />
    {/each}
  </g>
</svg>

<style>
  svg { display: block; overflow: visible; }
</style>
