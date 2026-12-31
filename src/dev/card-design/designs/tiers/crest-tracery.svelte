<script lang="ts" module>
  export const meta = { title: 'Gothic tracery', kind: 'tier' as const };
</script>

<script lang="ts">
  import type { TierProps } from '../../model.ts';
  import { tierColors } from '../../parts/metals.ts';

  let { pathway, size, metal = 'silver' }: TierProps = $props();
  const uid = $props.id();

  const tier = $derived(pathway.sequence >= 8 ? 0 : pathway.sequence >= 5 ? 1 : pathway.sequence >= 3 ? 2 : 3);
  const marks = $derived([9, 7, 4, 2][tier] - pathway.sequence + 1);
  const colors = $derived(tierColors(metal, tier, pathway.color));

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

<svg width={size} height={size} viewBox="0 0 100 100" aria-label="{pathway.name}, Sequence {pathway.sequence}" role="img">
  <defs>
    <linearGradient id="{uid}-m" x1="0" y1="0" x2=".6" y2="1">
      <stop style:stop-color={colors[0]} /><stop offset="1" style:stop-color={colors[1]} />
    </linearGradient>
    <radialGradient id="{uid}-h"><stop offset=".3" stop-color={pathway.color} stop-opacity=".65" /><stop offset="1" stop-color={pathway.color} stop-opacity=".12" /></radialGradient>
    <clipPath id="{uid}-c"><circle cx="50" cy="50" r="34" /></clipPath>
  </defs>
  <g fill="url(#{uid}-m)" stroke="#120c08" stroke-width="2.5" stroke-linejoin="round">
    {#if tier === 0}
      <path d="M50-4C59 9 92 16 92 50a42 42 0 0 1-84 0C8 16 41 9 50-4Z" />
    {:else if tier === 1}
      <path d={ogees([64, 55, 64, 55], 39)} />
    {:else if tier === 2}
      <path d={ogees([66, 56, 66, 56, 66, 56, 66, 56], 40)} />
    {:else}
      <path d={wing} />
      <path d={wing} transform="matrix(-1 0 0 1 100 0)" />
      {#if pathway.sequence === 1}
        <path d="M30 16Q28 2 20-8Q35-7 40 3Q41-11 50-21Q59-11 60 3Q65-7 80-8Q72 2 70 16Z" />
      {/if}
      <circle cx="50" cy="50" r="42" />
    {/if}
  </g>
  <circle cx="50" cy="50" r="38.5" fill="none" stroke="#120c08" stroke-width="2" />
  <circle cx="50" cy="50" r="34" fill="#140e12" />
  <circle cx="50" cy="50" r="34" fill="url(#{uid}-h)" />
  <image href={pathway.symbol.color} x="13" y="13" width="74" height="74" clip-path="url(#{uid}-c)" />
  <g style:fill={colors[0]} stroke="#120c08" stroke-width="2.5" stroke-linejoin="round">
    {#each { length: marks } as _, i (i)}
      <path transform="translate({50 + (i - (marks - 1) / 2) * 19} 90)" d="M0-12Q9-6 9 0Q9 6 0 12Q-9 6-9 0Q-9-6 0-12Z" />
    {/each}
  </g>
</svg>

<style>
  svg { display: block; overflow: visible; }
</style>
