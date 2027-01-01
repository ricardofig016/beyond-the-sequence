<script lang="ts" module>
  export const meta = { title: 'Crimson moon' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';

  let { value, size = 40 }: ConvergenceProps = $props();
  // Ten steps from a new moon to a full blood moon.
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px">
  <i style:--dark="{100 - value * 10}%" class:full={value === 10}></i>
</div>

<style>
  div { position: relative; flex: none; width: var(--size); height: var(--size); pointer-events: auto; font-family: var(--font-display); color: #f1e4c2; }
  i { position: absolute; inset: 6%; overflow: hidden; border-radius: 50%; border: 1px solid #c9a45c; background: radial-gradient(circle at 38% 32%, #ff8a6e, #b5262f 55%, #5c0d18); box-shadow: 0 0 10px #b5262f66; }
  i::after { content: ''; position: absolute; inset: -1px; border-radius: 50%; background: #2a1016b8; box-shadow: inset -3px 0 4px -1px #ff8a6e99; translate: calc(var(--dark) - 100%); transition: translate .6s; }
  i.full { box-shadow: 0 0 16px 4px #e0404aaa; }
</style>
