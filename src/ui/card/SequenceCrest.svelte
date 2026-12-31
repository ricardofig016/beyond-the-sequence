<script lang="ts">
  import { mutedPaint, tierOf, type TierPaint } from './paint.ts';
  import type { PathwayRef } from './model.ts';
  import Frame from './EmblemFrame.svelte';

  /** A pathway and Sequence as a Gothic tracery emblem. `size` is the width. */
  let { pathway, size, paint: given }: { pathway: PathwayRef; size: number; paint?: TierPaint } = $props();
  const uid = $props.id();

  const tier = $derived(tierOf(pathway.sequence));
  const marks = $derived([9, 7, 4, 2][tier] - pathway.sequence + 1);
  const paint = $derived(given ?? mutedPaint(tier, pathway.color));

  const at = (turn: number, r: number) =>
    `${(50 + Math.sin(turn * 2 * Math.PI) * r).toFixed(1)} ${(50 - Math.cos(turn * 2 * Math.PI) * r).toFixed(1)}`;
  // Wrought iron: every point is an ogee arch, the flame-tipped curve of Victorian Gothic.
  const ogees = (tips: number[], foot: number) => {
    const n = tips.length;
    return `M${at(-.5 / n, foot)}${tips.map((tip, i) =>
      `C${at((i - .28) / n, foot * 1.2)} ${at((i - .02) / n, tip * .76)} ${at(i / n, tip)}C${at((i + .02) / n, tip * .76)} ${at((i + .28) / n, foot * 1.2)} ${at((i + .5) / n, foot)}`).join('')}Z`;
  };
  const wing = 'M28 24C10 22-8 16-16-3C-17 17-9 29 4 36C-4 37-12 34-19 27C-17 46-5 55 8 56C3 59-3 59-9 56C-4 71 10 78 28 76Z';
</script>

<svg width={size} height={size} viewBox="0 0 100 100" aria-label="{pathway.name}, Sequence {pathway.sequence} {pathway.sequenceName}" role="img" data-tip="{pathway.name} · Sequence {pathway.sequence}: {pathway.sequenceName}">
  <defs>
    <radialGradient id="{uid}-h"><stop offset=".3" stop-color={pathway.color} stop-opacity=".65" /><stop offset="1" stop-color={pathway.color} stop-opacity=".12" /></radialGradient>
    <clipPath id="{uid}-c"><circle cx="50" cy="50" r="34" /></clipPath>
  </defs>
  {#if pathway.sequence === 1}
    <!-- A saint's nimbus from a church window: a ring behind the head, finished with three flame tips. -->
    <circle cx="50" cy="20" r="39" fill="none" style:stroke={paint.halo} stroke-width="18" opacity=".2" />
    <g stroke="#120c08" stroke-linejoin="round">
      <circle cx="50" cy="20" r="39" fill="none" stroke-width="11" />
      <path d="M50-37Q51-28 60-20H40Q49-28 50-37ZM11-10Q17-6 27-8L17 6Q17-3 11-10ZM89-10Q83-6 73-8L83 6Q83-3 89-10Z" style:fill={paint.halo} stroke-width="2.5" />
      <circle cx="50" cy="20" r="39" fill="none" style:stroke={paint.halo} stroke-width="6.5" />
    </g>
  {/if}
  <Frame {uid} {paint}>
    {#snippet shape()}
      {#if tier === 0}
        <path d="M50-4C59 9 92 16 92 50a42 42 0 0 1-84 0C8 16 41 9 50-4Z" />
      {:else if tier === 1}
        <path d={ogees([64, 55, 64, 55], 39)} />
      {:else if tier === 2}
        <path d={ogees([66, 56, 66, 56, 66, 56, 66, 56], 40)} />
      {:else}
        <path d={wing} />
        <path d={wing} transform="matrix(-1 0 0 1 100 0)" />
        <circle cx="50" cy="50" r="42" />
      {/if}
    {/snippet}
  </Frame>
  <circle cx="50" cy="50" r="38.5" fill="none" stroke="#120c08" stroke-width="2" />
  <circle cx="50" cy="50" r="34" fill="#140e12" />
  <circle cx="50" cy="50" r="34" fill="url(#{uid}-h)" />
  <image href={pathway.symbol.color} x="13" y="13" width="74" height="74" clip-path="url(#{uid}-c)" />
  {#if paint.collar}<circle cx="50" cy="50" r="35" fill="none" style:stroke={paint.collar.color} stroke-width={paint.collar.width} />{/if}
  <g style:fill={paint.mark} stroke="#120c08" stroke-width="2.5">
    {#each { length: marks } as _, i (i)}
      <path transform="translate({50 + (i - (marks - 1) / 2) * 19} 90)" d="M0-10L9 0L0 10L-9 0Z" />
    {/each}
  </g>
</svg>

<style>
  svg { display: block; overflow: visible; }
</style>
