<script lang="ts" module>
  export const meta = { title: 'Crimson moon III' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';
  import { litPath } from '../../../../ui/hud/moon.ts';
  import MoonSurface from '../../../../ui/hud/MoonSurface.svelte';

  let { value, size = 40 }: ConvergenceProps = $props();
  const uid = $props.id();
  // A bare painted moon. Only the phase follows Convergence; its colours never do.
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
    </defs>
    <!-- Earthshine: the night side keeps its seas and craters. -->
    <use href="#{uid}-face" />
    <circle r="48.2" fill="#14070f" opacity=".85" />
    <g mask="url(#{uid}-phase)"><use href="#{uid}-face" /></g>
    <circle r="48.3" fill="none" stroke="#b8635a" stroke-width="1.4" opacity=".65" />
    <text y="2">{value}</text>
  </svg>
</div>

<style>
  div { flex: none; width: var(--size); height: var(--size); pointer-events: auto; }
  svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 0 4px #b5262f66) drop-shadow(0 3px 3px #000b); }
  text { font: 700 48px var(--font-display); font-variant-numeric: lining-nums; text-anchor: middle; dominant-baseline: central; fill: #fbeeda; stroke: #24050a; stroke-width: 8px; stroke-linejoin: round; paint-order: stroke; }
</style>
