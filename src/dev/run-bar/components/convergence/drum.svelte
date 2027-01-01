<script lang="ts" module>
  export const meta = { title: 'Counter drum' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';

  let { value, size = 40 }: ConvergenceProps = $props();
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px">
  <span><b>{value}</b></span>
  <small>Conv.</small>
</div>

<style>
  div { position: relative; flex: none; display: grid; place-content: center; justify-items: center; height: var(--size); pointer-events: auto; font-family: var(--font-display); font-variant-numeric: lining-nums; }
  div { width: calc(var(--size) * 1.25); padding: 3px 3px 1px; border-radius: 5px; background: var(--brass); box-shadow: 0 0 0 1px #0b0709, 0 3px 7px #000b; }
  span { display: grid; place-items: center; width: calc(var(--size) * 1.25 - 6px); height: calc(var(--size) * .68); border-radius: 2px; background: linear-gradient(#000, #b9a784 24%, #efe2c0 50%, #b9a784 76%, #000); }
  b { font-size: calc(var(--size) * .56); line-height: 1; color: #1c1210; }
  small { font-size: max(7px, calc(var(--size) * .18)); line-height: 1.3; text-transform: uppercase; letter-spacing: .08em; color: #2a1c0a; font-weight: 700; }
</style>
