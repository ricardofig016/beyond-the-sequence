<script lang="ts" module>
  export const meta = { title: 'Crimson moon numeral' };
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
  div { width: var(--size); border-radius: 50%; border: 2px solid transparent; background: radial-gradient(circle at 34% 28%, #a83a3a, #6d141f 55%, #2c060d) padding-box, var(--brass) border-box; box-shadow: 0 0 0 1px #0b0709, 0 0 12px #b5262f55, 0 3px 7px #000b; }
  div::before { content: ''; position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(circle at 70% 66%, #0004 0 9%, transparent 11%), radial-gradient(circle at 28% 70%, #0003 0 6%, transparent 8%), var(--grain); }
  b { position: relative; font-size: calc(var(--size) * .52); line-height: 1; color: #ffeac4; text-shadow: 0 2px 2px #2a0408, 0 0 6px #2a0408; }
</style>
