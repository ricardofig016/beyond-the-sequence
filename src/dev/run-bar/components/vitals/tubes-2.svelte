<script lang="ts" module>
  export const meta = { title: 'Glass tubes II' };
</script>

<script lang="ts">
  import Count from '../../Count.svelte';
  import { vitalsOf, type VitalsProps } from '../../model.ts';

  let { hud, layout = 'row', icon }: VitalsProps = $props();
  const vitals = $derived(vitalsOf(hud, icon));
  // Deep and lit shades of each liquid.
  const liquid: Record<string, [string, string]> = { Health: ['#4d0a14', '#b52f3b'], Stability: ['#10254a', '#3f6fae'] };
</script>

<div class="vitals {layout}">
  {#each vitals as vital (vital.label)}
    <div class="vital" style:--deep={liquid[vital.label][0]} style:--lit={liquid[vital.label][1]} style:--fill="{(vital.value / vital.max) * 100}%" data-tip="{vital.label} · {vital.value} of {vital.max}">
      <span class="sign"><vital.icon size={17} strokeWidth={2} /></span>
      <div class="tube">
        <i class="cap"></i>
        <div class="glass">
          <div class="liquid" class:empty={vital.value <= 0}></div>
          <div class="marks"></div>
        </div>
        <i class="cap"></i>
      </div>
      <b class="m-stamp"><Count value={vital.value} /></b>
    </div>
  {/each}
</div>

<style>
  .vitals { display: flex; gap: 22px; pointer-events: auto; font-family: var(--font-display); }
  .vital { display: flex; align-items: center; gap: 7px; }
  /* The sign is struck into a brass boss. */
  .sign { display: grid; place-items: center; width: 30px; height: 30px; border: 2px solid transparent; border-radius: 50%; background: radial-gradient(circle at 40% 30%, var(--lit), var(--deep) 75%) padding-box, var(--brass) border-box; box-shadow: 0 0 0 1px #0b0709, 0 2px 4px #000b; color: #f8e9c6; filter: drop-shadow(0 1px 0 #0008); }
  .tube { display: flex; align-items: center; }
  .cap { position: relative; z-index: 1; flex: none; width: 9px; height: 24px; border-radius: 2px; background: repeating-linear-gradient(90deg, #0000 0 2px, #0005 2px 3px), var(--brass-rod); box-shadow: 0 0 0 1px #0b0709, 0 2px 4px #000c; }
  .glass { position: relative; width: 116px; height: 18px; overflow: hidden; background: linear-gradient(#000d, #1a1419 45%, #0a070a); box-shadow: 0 0 0 1px #0b0709, 0 3px 6px #0009; }
  /* The reflections belong to the glass, so they run over liquid and air alike. */
  .glass::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#0000 8%, #ffffff59 14%, #ffffff14 30%, #0000 44% 66%, #0007 92%, #ffffff30); }
  .liquid { position: absolute; inset: 1px auto 1px 0; width: var(--fill); background: radial-gradient(circle at 22% 62%, #fff5 0 1px, #0000 2px), radial-gradient(circle at 57% 38%, #fff4 0 1.5px, #0000 2.5px), radial-gradient(circle at 81% 70%, #fff4 0 1px, #0000 2px), linear-gradient(var(--lit), var(--deep) 78%); transition: width .6s cubic-bezier(.3,.7,.3,1), height .6s cubic-bezier(.3,.7,.3,1); }
  /* The meniscus: a bright rim where the liquid ends. */
  .liquid::after { content: ''; position: absolute; inset: 0 0 0 auto; width: 3px; border-radius: 50%; background: #ffffff70; box-shadow: 0 0 6px 1px var(--lit); }
  .empty { visibility: hidden; }
  .marks { position: absolute; inset: auto 0 0; height: 5px; background: repeating-linear-gradient(90deg, #0000 0 10.6px, #f1e4c28c 10.6px 11.6px); }
  b { font-size: 17px; min-width: 2.1em; }

  .column { gap: 10px; }
  .column .vital { flex-direction: column; gap: 6px; }
  .column .tube { order: -1; flex-direction: column; }
  .column .cap { width: 28px; height: 9px; background: repeating-linear-gradient(#0000 0 2px, #0005 2px 3px), linear-gradient(90deg, #5a401c, #f8e2a6 30%, #b08a45 52%, #4d3617 82%, #9a783c); }
  .column .glass { width: 20px; height: var(--tube-height, 104px); }
  .column .glass::after { background: linear-gradient(90deg, #0000 8%, #ffffff59 16%, #ffffff14 32%, #0000 46% 66%, #0007 92%, #ffffff30); }
  .column .liquid { inset: auto 1px 0; width: auto; height: var(--fill); background: radial-gradient(circle at 62% 22%, #fff5 0 1px, #0000 2px), radial-gradient(circle at 38% 57%, #fff4 0 1.5px, #0000 2.5px), radial-gradient(circle at 70% 81%, #fff4 0 1px, #0000 2px), linear-gradient(90deg, var(--lit), var(--deep) 82%); }
  .column .liquid::after { inset: 0 0 auto; width: auto; height: 3px; }
  .column .marks { inset: 0 0 0 auto; width: 6px; height: auto; background: repeating-linear-gradient(#0000 0 9.4px, #f1e4c28c 9.4px 10.4px); }
  .column b { min-width: 0; font-size: 15px; }
</style>
