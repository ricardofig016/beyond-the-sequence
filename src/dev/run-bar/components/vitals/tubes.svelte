<script lang="ts" module>
  export const meta = { title: 'Glass tubes' };
</script>

<script lang="ts">
  import Count from '../../../../ui/hud/Count.svelte';
  import { vitalsOf, type VitalsProps } from '../../../../ui/hud/model.ts';

  let { hud, layout = 'row', icon }: VitalsProps = $props();
  const vitals = $derived(vitalsOf(hud, icon));
</script>

<div class="vitals {layout}">
  {#each vitals as vital (vital.label)}
    <div class="vital" style:--tint={vital.tint} style:--fill="{(vital.value / vital.max) * 100}%" data-tip="{vital.label} · {vital.value} of {vital.max}">
      <vital.icon size={18} />
      <div class="tube"><i></i></div>
      <b><Count value={vital.value} /></b>
    </div>
  {/each}
</div>

<style>
  .vitals { display: flex; gap: 20px; pointer-events: auto; color: #e8dab8; font-family: var(--font-display); }
  .vital :global(svg) { color: color-mix(in oklch, var(--tint), white 45%); }
  .vital { display: flex; align-items: center; gap: 6px; }
  .tube { position: relative; overflow: hidden; border: 1px solid #c9a45c99; border-radius: 9px; background: #0b080b; box-shadow: inset 0 2px 5px #000c; }
  i { position: absolute; background: var(--tint); transition: width .5s ease-out, height .5s ease-out; }
  b { font-size: 15px; min-width: 2.2em; }
  .row .tube { width: 100px; height: 14px; }
  .row i { inset: 0 auto 0 0; width: var(--fill); box-shadow: inset 0 3px 3px #fff3; }
  .column { gap: 14px; }
  .column .vital { flex-direction: column; gap: 4px; }
  .column .tube { order: -1; width: 16px; height: var(--tube-height, 96px); }
  .column i { inset: auto 0 0; height: var(--fill); box-shadow: inset 4px 0 4px #fff3; }
  .column b { min-width: 0; font-size: 14px; }
</style>
