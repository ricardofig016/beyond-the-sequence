<script lang="ts" module>
  export const meta = { title: 'Star seals', kind: 'tier' as const };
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
    <radialGradient id="{uid}-h"><stop offset=".3" stop-color={pathway.color} stop-opacity=".65" /><stop offset="1" stop-color={pathway.color} stop-opacity=".12" /></radialGradient>
    <clipPath id="{uid}-c"><circle cx="50" cy="50" r="30" /></clipPath>
    {#if paint.radial}
      <radialGradient id="{uid}-m" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="68">
        {#each paint.stops as [offset, color], i (i)}<stop {offset} style:stop-color={color} />{/each}
      </radialGradient>
    {:else}
      <linearGradient id="{uid}-m" x1="0" y1="0" x2=".6" y2="1">
        {#each paint.stops as [offset, color], i (i)}<stop {offset} style:stop-color={color} />{/each}
      </linearGradient>
    {/if}
  </defs>
  {#if pathway.sequence === 1}
    <!-- A thin ring of light, level above the seal's point. -->
    <g fill="none">
      <ellipse cx="50" cy="-20" rx="29" ry="9" style:stroke={paint.halo} stroke-width="14" opacity=".22" />
      <ellipse cx="50" cy="-20" rx="29" ry="9" stroke="#120c08" stroke-width="9" />
      <ellipse cx="50" cy="-20" rx="29" ry="9" style:stroke={paint.halo} stroke-width="5.5" />
    </g>
  {/if}
  <!-- The seal is linework, so the colourway runs along the lines; enamel fills their core. -->
  <g fill="#1b141d" stroke-linejoin="round">
    <path d={outline} style:stroke={paint.edge} stroke-width="13" />
    <path d={outline} fill="none" stroke="url(#{uid}-m)" stroke-width="8" />
    {#if paint.enamel}<path d={outline} fill="none" style:stroke={paint.enamel[1]} stroke-width="4.5" />
    {:else if paint.bevel}<path d={outline} fill="none" style:stroke={paint.bevel.color} stroke-width="1.5" />{/if}
  </g>
  <circle cx="50" cy="50" r="35" fill="url(#{uid}-m)" style:stroke={paint.edge} stroke-width="2.5" />
  <circle cx="50" cy="50" r="30" fill="#140e12" />
  <circle cx="50" cy="50" r="30" fill="url(#{uid}-h)" />
  <image href={pathway.symbol.color} x="17.5" y="17.5" width="65" height="65" clip-path="url(#{uid}-c)" />
  {#if paint.collar}<circle cx="50" cy="50" r="31.5" fill="none" style:stroke={paint.collar.color} stroke-width={paint.collar.width} />{/if}
  <g style:fill={paint.mark} stroke="#120c08" stroke-width="3">
    {#each { length: marks } as _, i (i)}
      <circle cx={50 + (i - (marks - 1) / 2) * 19} cy="90" r="8.5" />
    {/each}
  </g>
</svg>

<style>
  svg { display: block; overflow: visible; }
</style>
