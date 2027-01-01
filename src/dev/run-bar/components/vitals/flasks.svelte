<script lang="ts" module>
  export const meta = { title: 'Potion flasks' };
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
      <div class="flask"><i></i><b><Count value={vital.value} /></b></div>
      <vital.icon size={15} />
    </div>
  {/each}
</div>

<style>
  .vitals { display: flex; gap: 20px; pointer-events: auto; color: #e8dab8; font-family: var(--font-display); }
  .vital :global(svg) { color: color-mix(in oklch, var(--tint), white 45%); }
  .vital { display: flex; align-items: center; gap: 5px; }
  .vital > :global(svg) { order: -1; margin-top: 9px; }
  .column .vital > :global(svg) { order: 0; margin-top: 0; }
  .flask { position: relative; width: 46px; height: 46px; margin-top: 9px; border-radius: 50%; border: 1px solid #c9a45c; background: #0b080b; box-shadow: 0 3px 8px #000a; }
  .flask::before { content: ''; position: absolute; left: 50%; bottom: 100%; translate: -50%; width: 14px; height: 8px; border: 1px solid #c9a45c; border-bottom: 0; background: #1d161c; box-shadow: 0 -3px 0 #8a6a3a; }
  i { position: absolute; inset: 2px; border-radius: 50%; background: linear-gradient(transparent calc(100% - var(--fill)), var(--tint) 0); }
  .flask::after { content: ''; position: absolute; inset: 6px 24px 22px 8px; border-radius: 50%; background: #fff4; filter: blur(2px); }
  b { position: absolute; inset: 0; z-index: 1; display: grid; place-content: center; font-size: 14px; text-shadow: 0 1px 3px #000, 0 0 5px #000; }
  .column { flex-direction: column; gap: 10px; }
  .column .vital { flex-direction: column; align-items: center; }
</style>
