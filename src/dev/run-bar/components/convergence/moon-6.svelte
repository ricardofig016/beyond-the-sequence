<script lang="ts" module>
  export const meta = { title: 'Crimson moon VI' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../model.ts';
  import { litPath } from './moon.ts';
  import MoonSurface from './MoonSurface.svelte';

  let { value, size = 40 }: ConvergenceProps = $props();
  const uid = $props.id();
  // Crimson moon III in a slim gold ring, with a dark band between the two.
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

    <!-- A dark band holds the moon apart from one slim gold ring. -->
    <circle r="49.4" fill="#170a0f" />
    <circle r="46.8" fill="none" stroke="url(#{uid}-brass)" stroke-width="5" />
    <g transform="scale(.85)">
      <use href="#{uid}-face" />
      <circle r="48.2" fill="#14070f" opacity=".85" />
      <g mask="url(#{uid}-phase)"><use href="#{uid}-face" /></g>
      <circle r="47.6" fill="none" stroke="#b8635a" stroke-width="1.2" opacity=".55" />
    </g>
    <text y="1.5">{value}</text>
  </svg>
</div>

<style>
  div { flex: none; width: var(--size); height: var(--size); pointer-events: auto; }
  svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px #000c); }
  text { font: 700 45px var(--font-display); font-variant-numeric: lining-nums; text-anchor: middle; dominant-baseline: central; fill: #fbeeda; stroke: #24050a; stroke-width: 7.5px; stroke-linejoin: round; paint-order: stroke; }
</style>
