<script lang="ts" module>
  export const meta = { title: 'Glass tubes VI' };
</script>

<script lang="ts">
  import Count from '../../Count.svelte';
  import { vitalsOf, type VitalsProps } from '../../model.ts';

  let { hud, layout = 'row', icon }: VitalsProps = $props();
  const vitals = $derived(vitalsOf(hud, icon));

  // The meniscus: a sine wave 18px long, repeated so it can slide by one length and loop.
  const wave = (phase: number) =>
    Array.from({ length: 55 }, (_, y) => `${(4 + 1.4 * Math.sin((y / 18) * 2 * Math.PI + phase)).toFixed(2)} ${y}`).join('L');
  const front = wave(0);
  const back = wave(2.4);
  // Where each bubble rests without motion, how high it rides, its size, and how long it takes to reach the surface.
  const bubbles = [
    { at: 22, y: 58, size: 3.5, time: 8.5, delay: -1 },
    { at: 51, y: 26, size: 2, time: 11, delay: -6.5 },
    { at: 74, y: 66, size: 2.5, time: 9.5, delay: -4 },
  ];
</script>

<div class="vitals {layout}">
  {#each vitals as vital, index (vital.label)}
    {@const fill = (vital.value / vital.max) * 100}
    <div class="vital" style:--deep={vital.deep} style:--lit={vital.lit} style:--sign={vital.sign} style:--off="{index * -3.7}s"
      style:--level={fill > 0 ? `max(${Math.min(fill, 100)}%, 5px)` : '0px'} data-tip="{vital.label} · {vital.value} of {vital.max}">
      <vital.icon size={17} strokeWidth={1.9} />
      <div class="holder">
        <!-- Drawn lying down; the column layout stands it on end, so the bubbles rise. -->
        <div class="tube">
          <div class="bore" class:empty={fill <= 0}>
            <div class="liquid">
              <i class="glow"></i>
              <i class="glow far"></i>
              {#each bubbles as bubble (bubble.at)}
                <span class="rise" style:--at="{bubble.at}%" style:--time="{bubble.time}s" style:--delay="{bubble.delay}s">
                  <i style:top="{bubble.y}%" style:width="{bubble.size}px" style:height="{bubble.size}px"></i>
                </span>
              {/each}
              <i class="shine"></i>
            </div>
            <div class="surface">
              <svg width="8" height="54" viewBox="0 0 8 54" aria-hidden="true">
                <path class="echo" d="M{back}" />
                <path class="air" d="M8 0L{front}L8 54Z" />
                <path class="rim" d="M{front}" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <b><Count value={vital.value} /></b>
    </div>
  {/each}
</div>

<style>
  .vitals { display: flex; gap: 22px; pointer-events: auto; color: #e8dab8; font-family: var(--font-display); text-shadow: 0 1px 3px #000; }
  .vital { display: flex; align-items: center; gap: 8px; }
  .vital > :global(svg) { color: var(--sign); filter: drop-shadow(0 0 1px #000) drop-shadow(0 1px 2px #000); }
  /* A glass tube with a brass ferrule at each end and one reflection. */
  .tube { position: relative; width: 110px; height: 15px; border-block: 2px solid #a9894f80; background: #0a0709; box-shadow: 0 2px 4px #0009; }
  .tube::before, .tube::after { content: ''; position: absolute; top: -4px; bottom: -4px; width: 5px; border-radius: 1px; background: linear-gradient(#6d5228, #d9bd7c 35%, #8a6a36 65%, #4d3617); box-shadow: 0 0 0 1px #0b0709; }
  .tube::before { right: 100%; }
  .tube::after { left: 100%; }
  b { font-size: 15px; font-weight: 500; min-width: 2.1em; font-variant-numeric: lining-nums; }

  .bore { position: absolute; inset: 0; overflow: hidden; }
  .empty { visibility: hidden; }
  .liquid { position: absolute; inset: 0 auto 0 0; width: var(--level); overflow: hidden; background: linear-gradient(var(--lit), var(--deep)); transition: width .5s ease-out; }
  .liquid i { position: absolute; }
  .shine { inset: 0; background: linear-gradient(#ffffff2e 12%, #0000 38%); }
  /* Two slow veils of light drifting against each other. */
  .glow { inset: 0 0 0 -46px; opacity: .3; background: radial-gradient(ellipse 15px 5px at 30% 72%, var(--sign), #0000) 0 0 / 46px 100%; }
  .glow.far { opacity: .2; background: radial-gradient(ellipse 11px 4px at 65% 35%, var(--sign), #0000) 0 0 / 46px 100%; right: -46px; }
  .rise { position: absolute; inset: 0; translate: var(--at); }
  .rise i { left: 0; margin-top: -1px; border-radius: 50%; background: radial-gradient(circle at 35% 32%, #fff9 0 15%, #0000 40%, color-mix(in srgb, var(--sign), #fff 35%) 78%, #0000); opacity: .75; }

  /* The surface: the dark of the empty glass, cut to a wave, slides over the end of the liquid. */
  .surface { position: absolute; top: 0; bottom: 0; left: calc(var(--level) - 6px); width: 8px; transition: left .5s ease-out; }
  .surface svg { display: block; overflow: visible; }
  .air { fill: #0a0709; }
  .echo, .rim { fill: none; stroke: var(--sign); }
  .rim { stroke-width: 1; opacity: .75; }
  /* The far side of the meniscus, showing through just behind the near one. */
  .echo { stroke-width: 1.2; opacity: .3; translate: -2px; }

  .column { gap: 16px; }
  .column .vital { flex-direction: column; gap: 7px; }
  .column .holder { order: -1; position: relative; width: 16px; height: var(--tube-height, 100px); margin-block: 5px; }
  .column .tube { position: absolute; left: 50%; top: 50%; width: var(--tube-height, 100px); height: 16px; translate: -50% -50%; rotate: -90deg; box-shadow: -2px 0 4px #0009; }
  .column b { min-width: 0; font-size: 14px; }

  @media (prefers-reduced-motion: no-preference) {
    .surface svg { animation: ripple 4.2s linear var(--off) infinite; }
    .echo { animation: slosh 4.6s ease-in-out var(--off) infinite alternate; }
    .glow { animation: drift 9s linear var(--off) infinite; }
    .glow.far { animation: drift 13s linear var(--off) infinite reverse; }
    .rise { animation: rise var(--time) linear calc(var(--delay) + var(--off)) infinite; }
    .rise i { animation: bob 2.3s ease-in-out var(--delay) infinite alternate; }
  }
  @keyframes ripple { from { translate: 0 -36px; } to { translate: 0 -18px; } }
  @keyframes slosh { from { translate: -3px; } to { translate: -1px; } }
  @keyframes drift { to { translate: 46px; } }
  @keyframes rise { 0% { translate: 0; opacity: 0; } 15%, 82% { opacity: 1; } 100% { translate: 100%; opacity: 0; } }
  @keyframes bob { from { translate: 0 -1px; } to { translate: 0 1.5px; } }
</style>
