<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { TierPaint } from '../metals.ts';

  /** Paints a tier emblem's outline: the metal, then whatever the colourway sets into it. `shape` must not paint itself. */
  let { uid, paint, shape }: { uid: string; paint: TierPaint; shape: Snippet } = $props();
</script>

<defs>
  {#if paint.radial}
    <radialGradient id="{uid}-m" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="68">
      {#each paint.stops as [offset, color], i (i)}<stop {offset} style:stop-color={color} />{/each}
    </radialGradient>
  {:else}
    <linearGradient id="{uid}-m" x1="0" y1="0" x2=".6" y2="1">
      {#each paint.stops as [offset, color], i (i)}<stop {offset} style:stop-color={color} />{/each}
    </linearGradient>
  {/if}
  {#if paint.enamel}
    <linearGradient id="{uid}-e" x1=".1" y1="0" x2=".7" y2="1">
      {#each paint.enamel as color, i (i)}<stop offset={[0, .42, 1][i]} style:stop-color={color} />{/each}
    </linearGradient>
  {/if}
</defs>
{#if paint.enamel}
  <!-- Strokes under a fill give one rim round the whole union of shapes, with the glass inside it. -->
  <g fill="none" stroke-linejoin="round">
    <g style:stroke={paint.edge} stroke-width="13">{@render shape()}</g>
    <g stroke="url(#{uid}-m)" stroke-width="9">{@render shape()}</g>
    <g stroke="#120c08" stroke-width="2.5">{@render shape()}</g>
  </g>
  <g fill="url(#{uid}-e)">{@render shape()}</g>
{:else}
  <g fill="url(#{uid}-m)" style:stroke={paint.edge} stroke-width={paint.edgeWidth ?? 2.5} stroke-linejoin="round">{@render shape()}</g>
{/if}
{#if paint.bevel}
  <g transform="translate(50 50) scale(.86) translate(-50 -50)" fill="none" style:stroke={paint.bevel.color} stroke-width={paint.bevel.width} stroke-linejoin="round">{@render shape()}</g>
{/if}
