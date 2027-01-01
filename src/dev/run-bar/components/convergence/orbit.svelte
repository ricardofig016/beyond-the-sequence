<script lang="ts" module>
  export const meta = { title: 'Converging stars' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';

  let { value, size = 40 }: ConvergenceProps = $props();
  // Ten stars fall inwards, one for each level, towards the one at the centre.
  const stars = Array.from({ length: 10 }, (_, i) => i);
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px">
  <b></b>
  {#each stars as star (star)}<i class:lit={star < value} style:rotate="{star * 36}deg" style:--out={star < value ? .24 : .46}></i>{/each}
</div>

<style>
  div { position: relative; flex: none; width: var(--size); height: var(--size); pointer-events: auto; font-family: var(--font-display); color: #f1e4c2; }
  b { position: absolute; inset: 37%; rotate: 45deg; background: #f0cf86; box-shadow: 0 0 8px #f0cf86; }
  i { position: absolute; left: 50%; top: 50%; width: 5px; height: 5px; margin: -2.5px; border-radius: 50%; background: #6d6070; translate: 0 0; transform: translateY(calc(var(--size) * var(--out) * -1)); transition: transform .5s; }
  i.lit { background: #ff8a7a; box-shadow: 0 0 6px #ff5a5a; }
</style>
