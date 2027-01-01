<script lang="ts" module>
  export const meta = { title: 'Brass plaque' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';

  let { value, size = 40 }: ConvergenceProps = $props();
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px">
  <small>Convergence</small>
  <b>{value}</b>
</div>

<style>
  div { position: relative; flex: none; display: grid; place-content: center; justify-items: center; height: var(--size); pointer-events: auto; font-family: var(--font-display); font-variant-numeric: lining-nums; }
  div { width: calc(var(--size) * 2.2); border: 2px solid transparent; border-radius: 3px; background: linear-gradient(#2a2028, #140f14) padding-box, var(--brass) border-box; box-shadow: 0 0 0 1px #0b0709, inset 0 0 0 2px #0b0709, inset 0 0 0 3px #c9a45c55, 0 3px 7px #000b; }
  small { font-size: max(8px, calc(var(--size) * .17)); line-height: 1; letter-spacing: .1em; margin-right: -.1em; text-transform: uppercase; color: #d9c08a; }
  b { font-size: calc(var(--size) * .58); line-height: 1; color: #f6e6bd; text-shadow: 0 -1px 0 #000, 0 2px 3px #000; }
</style>
