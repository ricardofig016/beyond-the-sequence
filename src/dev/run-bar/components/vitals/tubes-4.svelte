<script lang="ts" module>
  export const meta = { title: 'Glass tubes IV' };
</script>

<script lang="ts">
  import Count from '../../../../ui/hud/Count.svelte';
  import { vitalsOf, type VitalsProps } from '../../../../ui/hud/model.ts';

  let { hud, layout = 'row', icon }: VitalsProps = $props();
  const vitals = $derived(vitalsOf(hud, icon));
</script>

<div class="vitals {layout}">
  {#each vitals as vital (vital.label)}
    <div class="vital" style:--deep={vital.deep} style:--lit={vital.lit} style:--sign={vital.sign} style:--fill="{(vital.value / vital.max) * 100}%" data-tip="{vital.label} · {vital.value} of {vital.max}">
      <vital.icon size={17} strokeWidth={1.9} />
      <div class="tube"><i></i></div>
      <b><Count value={vital.value} /></b>
    </div>
  {/each}
</div>

<style>
  .vitals { display: flex; gap: 22px; pointer-events: auto; color: #e8dab8; font-family: var(--font-display); text-shadow: 0 1px 3px #000; }
  .vital { display: flex; align-items: center; gap: 8px; }
  .vital :global(svg) { color: var(--sign); filter: drop-shadow(0 0 1px #000) drop-shadow(0 1px 2px #000); }
  /* A glass tube with a brass ferrule at each end and one reflection. */
  .tube { position: relative; width: 110px; height: 10px; border-block: 1px solid #a9894f80; background: #0a0709; box-shadow: 0 2px 4px #0009; }
  .tube::before, .tube::after { content: ''; position: absolute; top: -3px; bottom: -3px; width: 4px; border-radius: 1px; background: linear-gradient(#6d5228, #d9bd7c 35%, #8a6a36 65%, #4d3617); box-shadow: 0 0 0 1px #0b0709; }
  .tube::before { right: 100%; }
  .tube::after { left: 100%; }
  i { position: absolute; inset: 0 auto 0 0; width: var(--fill); background: linear-gradient(#ffffff2e 12%, #0000 38%), linear-gradient(var(--lit), var(--deep)); transition: width .5s ease-out, height .5s ease-out; }
  b { font-size: 15px; font-weight: 500; min-width: 2.1em; font-variant-numeric: lining-nums; }

  .column { gap: 16px; }
  .column .vital { flex-direction: column; gap: 7px; }
  .column .tube { order: -1; width: 11px; height: var(--tube-height, 100px); margin-block: 4px; border-block: 0; border-inline: 1px solid #a9894f80; }
  .column .tube::before, .column .tube::after { left: -3px; right: -3px; top: auto; bottom: auto; width: auto; height: 4px; background: linear-gradient(90deg, #6d5228, #d9bd7c 35%, #8a6a36 65%, #4d3617); }
  .column .tube::before { bottom: 100%; }
  .column .tube::after { top: 100%; }
  .column i { inset: auto 0 0; width: auto; height: var(--fill); background: linear-gradient(90deg, #0000 12%, #ffffff2e 26%, #0000 48%), linear-gradient(90deg, var(--lit), var(--deep)); }
  .column b { min-width: 0; font-size: 14px; }
</style>
