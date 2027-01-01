<script lang="ts" module>
  export const meta = { title: 'Wax seal' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';

  let { value, size = 40 }: ConvergenceProps = $props();
  const numerals = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px">
  <span>{numerals[value]}</span>
</div>

<style>
  div { position: relative; flex: none; width: var(--size); height: var(--size); pointer-events: auto; font-family: var(--font-display); color: #f1e4c2; }
  div { display: grid; place-items: center; border-radius: 47% 53% 50% 50% / 52% 48% 52% 48%; background: radial-gradient(circle at 35% 30%, #c2404a, #7c141f 60%, #4a0a12); box-shadow: inset 0 0 0 3px #0003, inset 0 0 0 4px #ff9a9a33, 0 3px 6px #000b; font-size: calc(var(--size) * .34); }
  span { text-shadow: 0 -1px 0 #3a060c, 0 1px 0 #ffffff44; }
</style>
