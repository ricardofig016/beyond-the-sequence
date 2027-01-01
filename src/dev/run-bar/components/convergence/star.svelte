<script lang="ts" module>
  export const meta = { title: 'Eight-point badge' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';

  let { value, size = 40 }: ConvergenceProps = $props();
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px">
  <b>{value}</b>
</div>

<style>
  div { position: relative; flex: none; display: grid; place-content: center; justify-items: center; height: var(--size); pointer-events: auto; font-family: var(--font-display); font-variant-numeric: lining-nums; }
  div { width: var(--size); filter: drop-shadow(0 3px 4px #000b); }
  div::before { content: ''; position: absolute; inset: -12%; background: var(--brass); clip-path: polygon(50% 0, 60% 22%, 85% 15%, 78% 40%, 100% 50%, 78% 60%, 85% 85%, 60% 78%, 50% 100%, 40% 78%, 15% 85%, 22% 60%, 0 50%, 22% 40%, 15% 15%, 40% 22%); }
  div::after { content: ''; position: absolute; inset: 13%; border-radius: 50%; background: radial-gradient(circle at 40% 30%, #4a2830, #170b10); box-shadow: 0 0 0 1.5px #0b0709; }
  b { position: relative; z-index: 1; font-size: calc(var(--size) * .46); line-height: 1; color: #f6e6bd; }
</style>
