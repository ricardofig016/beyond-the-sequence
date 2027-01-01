<script lang="ts" module>
  export const meta = { title: 'Crimson moon VII' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';
  import { litPath } from '../../../../ui/hud/moon.ts';
  import MoonSurface from '../../../../ui/hud/MoonSurface.svelte';

  let { value, size = 40 }: ConvergenceProps = $props();
  const uid = $props.id();
  // Crimson moon III edged directly in slim gold.
  const lit = $derived(litPath(value / 10, 48, 6));
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px">
  <svg viewBox="-50 -50 100 100" aria-hidden="true">
    <defs>
      <MoonSurface {uid} />
      <filter id="{uid}-soft" filterUnits="userSpaceOnUse" x="-60" y="-60" width="120" height="120"><feGaussianBlur stdDeviation="1.5" /></filter>
      <mask id="{uid}-phase" maskUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100">
        <path d={lit} fill="#fff" filter="url(#{uid}-soft)" />
      </mask>
      <linearGradient id="{uid}-brass" gradientUnits="userSpaceOnUse" x1="-36" y1="-36" x2="36" y2="36">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".22" stop-color="#f8e2a6" /><stop offset=".46" stop-color="#a98240" /><stop offset=".58" stop-color="#6f5126" /><stop offset=".78" stop-color="#eecf88" /><stop offset="1" stop-color="#6d4f23" />
      </linearGradient>
    </defs>

    <!-- One slim gold ring set straight against the moon. -->
    <g transform="scale(.94)">
      <use href="#{uid}-face" />
      <circle r="48.2" fill="#14070f" opacity=".85" />
      <g mask="url(#{uid}-phase)"><use href="#{uid}-face" /></g>
    </g>
    <circle r="47" fill="none" stroke="url(#{uid}-brass)" stroke-width="5" />
    <circle r="49.6" fill="none" stroke="#170f05" stroke-width=".8" />
    <text y="1.5">{value}</text>
  </svg>
</div>

<style>
  div { flex: none; width: var(--size); height: var(--size); pointer-events: auto; }
  svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px #000c); }
  text { font: 700 47px var(--font-display); font-variant-numeric: lining-nums; text-anchor: middle; dominant-baseline: central; fill: #fbeeda; stroke: #24050a; stroke-width: 8px; stroke-linejoin: round; paint-order: stroke; }
</style>
