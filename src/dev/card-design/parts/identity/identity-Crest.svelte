<script lang="ts">
  import { tierPaint, type Metal } from '../metals.ts';
  import Frame from '../../../../ui/card/EmblemFrame.svelte';
  import type { PathwayRef } from '../../model.ts';

  /** The pathway symbol in a frame whose outline grows with the Sequence tier. */
  let { pathway, size = 72, metal = 'silver' }: { pathway: PathwayRef; size?: number; metal?: Metal } = $props();
  const uid = $props.id();

  // Tiers follow the wiki: 9-8 low, 7-5 mid, 4-3 Saints, 2-1 Angels.
  const tier = $derived(pathway.sequence >= 8 ? 0 : pathway.sequence >= 5 ? 1 : pathway.sequence >= 3 ? 2 : 3);
  const pips = $derived([9, 7, 4, 2][tier] - pathway.sequence + 1);
  const paint = $derived(tierPaint(metal, tier, pathway.color));

  const star = (points: number, outer: number, inner: number) =>
    Array.from({ length: points * 2 }, (_, i) => {
      const a = (i * Math.PI) / points - Math.PI / 2;
      const r = i % 2 ? inner : outer;
      return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`;
    }).join(' ');
  const wing = 'M22 58C4 56 -12 40 -14 10C-6 20 0 22 6 23C0 16 -1 10 0 2C8 16 20 20 30 24Z';
</script>

<svg width={size} height={size} viewBox="0 0 100 100" aria-label="{pathway.name}, Sequence {pathway.sequence}" role="img">
  <defs>
    <radialGradient id="{uid}-h"><stop offset=".3" stop-color={pathway.color} stop-opacity=".75" /><stop offset="1" stop-color={pathway.color} stop-opacity=".12" /></radialGradient>
    <clipPath id="{uid}-c"><circle cx="50" cy="50" r="34" /></clipPath>
  </defs>
  {#if pathway.sequence === 1}
    <!-- A ring floating clear of the head. -->
    <g fill="none">
      <ellipse cx="50" cy="-9" rx="33" ry="11" style:stroke={paint.halo} stroke-width="17" opacity=".22" />
      <ellipse cx="50" cy="-9" rx="33" ry="11" stroke="#120c08" stroke-width="11" />
      <ellipse cx="50" cy="-9" rx="33" ry="11" style:stroke={paint.halo} stroke-width="7" />
    </g>
  {/if}
  <Frame {uid} {paint}>
    {#snippet shape()}
      {#if tier === 3}
        <path d={wing} />
        <path d={wing} transform="matrix(-1 0 0 1 100 0)" />
        <circle cx="50" cy="50" r="42" />
      {:else if tier === 2}
        <polygon points={star(8, 57, 39)} />
        <circle cx="50" cy="50" r="42" />
      {:else if tier === 1}
        <polygon points="31,5 69,5 95,31 95,69 69,95 31,95 5,69 5,31" />
      {:else}
        <circle cx="50" cy="50" r="40" />
      {/if}
    {/snippet}
  </Frame>
  <circle cx="50" cy="50" r="35" fill="#140e12" />
  <circle cx="50" cy="50" r="35" fill="url(#{uid}-h)" />
  <image href={pathway.symbol.color} x="13" y="13" width="74" height="74" clip-path="url(#{uid}-c)" />
  {#if paint.collar}<circle cx="50" cy="50" r="35" fill="none" style:stroke={paint.collar.color} stroke-width={paint.collar.width} />{/if}
  <g style:fill={paint.mark} stroke="#120c08" stroke-width="2.5">
    {#each { length: pips } as _, i (i)}
      <path transform="translate({50 + (i - (pips - 1) / 2) * 19} 90)" d="M0-10L9 0L0 10L-9 0Z" />
    {/each}
  </g>
</svg>

<style>
  svg { display: block; overflow: visible; }
</style>
