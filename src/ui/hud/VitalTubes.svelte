<script lang="ts">
  import Count from './Count.svelte';
  import { vitalsOf, type VitalsProps } from './model.ts';

  let { hud, layout = 'row', icon }: VitalsProps = $props();
  const vitals = $derived(vitalsOf(hud, icon));

  // A changing value wakes its liquid, as hover does, for the length of the count and a short tail.
  const live = $state([false, false]);
  const seen: number[] = [];
  const timers: ReturnType<typeof setTimeout>[] = [];
  $effect(() => {
    vitals.forEach(({ value }, index) => {
      if (seen[index] !== undefined && seen[index] !== value) {
        live[index] = true;
        clearTimeout(timers[index]);
        timers[index] = setTimeout(() => (live[index] = false), 1000);
      }
      seen[index] = value;
    });
  });
  $effect(() => () => timers.forEach(clearTimeout));

  // The meniscus: a sine wave 18px long, repeated so it can slide by one length and loop.
  const wave = (phase: number) =>
    Array.from({ length: 55 }, (_, y) => `${(4 + 1.4 * Math.sin((y / 18) * 2 * Math.PI + phase)).toFixed(2)} ${y}`).join('L');
  const front = wave(0);
  const back = wave(2.4);
  // One set of bubbles per stat: how far along it rests, how high it rides, its size, how long it takes to reach
  // the surface and where in its bob it starts. `at` stays within 15..82, where the rise keyframes show it.
  const bubbles = [
    [
      { at: 22, y: 58, size: 3.5, time: 8.5, bob: -1.15 },
      { at: 47, y: 26, size: 2, time: 11, bob: -3.45 },
      { at: 72, y: 66, size: 2.5, time: 9.5, bob: -1.15 },
    ],
    [
      { at: 31, y: 30, size: 2.5, time: 9.5, bob: -3.45 },
      { at: 58, y: 64, size: 3, time: 8.5, bob: -1.15 },
      { at: 80, y: 34, size: 2, time: 11, bob: -3.45 },
    ],
  ];
</script>

<div class="vitals {layout}">
  {#each vitals as vital, index (vital.label)}
    {@const fill = (vital.value / vital.max) * 100}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex (focus wakes the liquid, as hover does) -->
    <div class="vital" role="meter" aria-label={vital.label} aria-valuemin={0} aria-valuemax={vital.max} aria-valuenow={vital.value}
      tabindex="0" data-live={live[index] ? '' : undefined} style:--deep={vital.deep} style:--lit={vital.lit} style:--sign={vital.sign} style:--shift="{index * 19}px"
      style:--level={fill > 0 ? `max(${Math.min(fill, 100)}%, 5px)` : '0px'} data-tip="{vital.label} · {vital.value} of {vital.max}">
      <vital.icon size={17} strokeWidth={1.9} />
      <div class="holder">
        <!-- Drawn lying down; the column layout stands it on end, so the bubbles rise. -->
        <div class="tube">
          <div class="bore" class:empty={fill <= 0} class:full={fill >= 100}>
            <div class="liquid">
              <i class="glow"></i>
              <i class="glow far"></i>
              {#each bubbles[index] as bubble (bubble.at)}
                <span class="rise" style:--at="{bubble.at}%" style:--start={bubble.at} style:--time="{bubble.time}s" style:--bob="{bubble.bob}s">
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

  /* Above the far ferrule's dark outline, so the liquid meets the brass at both ends. */
  .bore { position: absolute; z-index: 1; inset: 0; overflow: hidden; }
  /* Hidden only once it has drained. */
  .empty { visibility: hidden; transition: visibility 0s .5s; }
  .liquid { position: absolute; inset: 0 auto 0 0; width: var(--level); overflow: hidden; background: linear-gradient(var(--lit), var(--deep)); transition: width .5s ease-out; }
  .liquid i { position: absolute; }
  /* At rest the liquid holds still and quiet; pointing at a stat, or a change in it, sets that one moving. */
  .glow, .rise i { transition: opacity .7s ease; }
  .echo { transition: opacity .7s ease; }
  .shine { inset: 0; background: linear-gradient(#ffffff2e 12%, #0000 38%); }
  /* Two slow veils of light drifting against each other. */
  .glow { inset: 0 0 0 -46px; opacity: .22; background: radial-gradient(ellipse 15px 5px at 30% 72%, var(--sign), #0000) 0 0 / 46px 100%; background-position-x: var(--shift); }
  .glow.far { opacity: .15; background: radial-gradient(ellipse 11px 4px at 65% 35%, var(--sign), #0000) 0 0 / 46px 100%; background-position-x: var(--shift); right: -46px; }
  .rise { position: absolute; inset: 0; translate: var(--at); }
  .rise i { left: 0; margin-top: -1px; border-radius: 50%; background: radial-gradient(circle at 35% 32%, #fff9 0 15%, #0000 40%, color-mix(in srgb, var(--sign), #fff 35%) 78%, #0000); opacity: .6; }

  /* The surface: the dark of the empty glass, cut to a wave, slides over the end of the liquid. */
  .surface { position: absolute; top: 0; bottom: 0; left: calc(var(--level) - 6px); width: 8px; transition: left .5s ease-out; }
  /* Brim full: the surface slides on out of the bore. */
  .full .surface { left: 100%; }
  /* The liquid runs on with it, or a dark gap opens between the two on the way to full. */
  .full .liquid { width: calc(100% + 6px); }
  .surface svg { display: block; overflow: visible; }
  .air { fill: #0a0709; }
  .echo, .rim { fill: none; stroke: var(--sign); }
  .rim { stroke-width: 1; opacity: .75; }
  /* The far side of the meniscus, showing through just behind the near one. */
  .echo { stroke-width: 1.2; opacity: .2; translate: -2px; }

  .column { gap: 16px; }
  .column .vital { flex-direction: column; gap: 7px; }
  .column .holder { order: -1; position: relative; width: 16px; height: var(--tube-height, 100px); margin-block: 5px; }
  .column .tube { position: absolute; left: 50%; top: 50%; width: var(--tube-height, 100px); height: 16px; translate: -50% -50%; rotate: -90deg; box-shadow: -2px 0 4px #0009; }
  .column b { min-width: 0; font-size: 14px; }

  @media (prefers-reduced-motion: no-preference) {
    /* Paused rather than removed, so everything stops where it is and carries on from there. The delays make
       the first paused frame the same picture as the motionless one above. */
    .vital { --play: paused; }
    .vital:is(:hover, :focus-visible, [data-live]) { --play: running; }
    .vital:is(:hover, :focus-visible, [data-live]) .glow { opacity: .3; }
    .vital:is(:hover, :focus-visible, [data-live]) .glow.far { opacity: .2; }
    .vital:is(:hover, :focus-visible, [data-live]) .rise i { opacity: .75; }
    .vital:is(:hover, :focus-visible, [data-live]) .echo { opacity: .3; }
    /* A change is brief, so its effects come up faster than on hover. */
    .vital[data-live] :is(.glow, .rise i, .echo) { transition-duration: .25s; }
    .surface svg { animation: ripple 4.2s linear infinite var(--play); }
    .echo { animation: slosh 4.6s ease-in-out -2.3s infinite alternate var(--play); }
    .glow { animation: drift 9s linear infinite var(--play); }
    .glow.far { animation: drift 13s linear infinite reverse var(--play); }
    .rise { animation: rise var(--time) linear calc(var(--time) * var(--start) / -100) infinite var(--play); }
    .rise i { animation: bob 2.3s ease-in-out var(--bob) infinite alternate var(--play); }
  }
  @keyframes ripple { from { translate: 0 -36px; } to { translate: 0 -18px; } }
  @keyframes slosh { from { translate: -3px; } to { translate: -1px; } }
  @keyframes drift { to { translate: 46px; } }
  @keyframes rise { 0% { translate: 0; opacity: 0; } 15%, 82% { opacity: 1; } 100% { translate: 100%; opacity: 0; } }
  @keyframes bob { from { translate: 0 -1.25px; } to { translate: 0 1.25px; } }
</style>
