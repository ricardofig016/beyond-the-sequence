<script lang="ts" module>
  export const meta = { title: 'Midnight clock' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';

  let { value, size = 40 }: ConvergenceProps = $props();
  // The hand creeps from seven o'clock to midnight.
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px">
  <i style:rotate="{-150 + value * 15}deg"></i>
</div>

<style>
  div { position: relative; flex: none; width: var(--size); height: var(--size); pointer-events: auto; font-family: var(--font-display); color: #f1e4c2; }
  div { border-radius: 50%; border: 2px solid #c9a45c; background: repeating-conic-gradient(from -1deg, #c9a45c 0 2deg, transparent 0 30deg), radial-gradient(circle, #1d161c 64%, transparent 65%), #1d161c; box-shadow: 0 3px 8px #000b; }
  div::after { content: ''; position: absolute; inset: 43%; border-radius: 50%; background: #f0cf86; }
  i { position: absolute; left: calc(50% - 1.5px); bottom: 50%; width: 3px; height: 36%; transform-origin: 50% 100%; background: linear-gradient(#ff5a5a, #f0cf86); border-radius: 2px; transition: rotate .5s; }
</style>
