<script lang="ts" module>
  export const meta = { title: 'Crimson moon II' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';
  // Cut from the moon in the game's sky painting.
  import moon from './blood-moon.webp';

  let { value, size = 40 }: ConvergenceProps = $props();
  const heat = $derived(value / 10);
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px" style:--heat={heat}>
  <img src={moon} alt="" draggable="false" />
  <b>{value}</b>
</div>

<style>
  div { position: relative; flex: none; display: grid; place-items: center; width: var(--size); height: var(--size); pointer-events: auto; }
  /* The moon reddens and blooms as Convergence rises. */
  img { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 50%; filter: saturate(calc(.25 + var(--heat) * 1.05)) brightness(calc(.72 + var(--heat) * .2)); box-shadow: 0 0 calc(var(--size) * (.12 + var(--heat) * .4)) calc(var(--size) * var(--heat) * .05) rgb(225 62 48 / calc(.2 + var(--heat) * .55)); }
  b { position: relative; font: 700 calc(var(--size) * .54)/1 var(--font-display); font-variant-numeric: lining-nums; color: #fbeeda; text-shadow: 0 0 2px #1c0406, 0 1px 3px #1c0406, 0 0 8px #1c0406cc; }
</style>
