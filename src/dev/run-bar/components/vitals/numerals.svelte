<script lang="ts" module>
  export const meta = { title: 'Numerals' };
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
      <vital.icon size={20} />
      <b><Count value={vital.value} /></b>
      <div class="line"><i></i></div>
    </div>
  {/each}
</div>

<style>
  .vitals { display: flex; gap: 20px; pointer-events: auto; color: #e8dab8; font-family: var(--font-display); }
  .vital :global(svg) { color: color-mix(in oklch, var(--tint), white 45%); }
  .vital { display: grid; grid-template-columns: auto auto; align-items: center; column-gap: 6px; }
  b { font-size: 21px; min-width: 1.8em; line-height: 1.1; }
  .line { grid-column: 1 / -1; height: 3px; background: #0b080bcc; }
  i { display: block; width: var(--fill); height: 100%; background: color-mix(in oklch, var(--tint), white 15%); transition: width .5s ease-out; }
  .column { flex-direction: column; gap: 12px; }
</style>
