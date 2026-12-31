<script lang="ts" module>
  export type Effect = 'recoil' | 'brand' | 'fog';
</script>

<script lang="ts">
  // The outside-run warning, laid over a 360x504 front. A card with no `outside` pathway gets nothing.
  import type { Snippet } from 'svelte';
  import type { PathwayRef } from '../model.ts';

  interface Props {
    children: Snippet;
    /** The pathway shown on a card from outside the run. */
    outside?: PathwayRef;
    run: PathwayRef;
    effect: Effect;
    /** Hovered, focused or held. */
    on: boolean;
  }
  let { children, outside, run, effect, on }: Props = $props();

  // x, y, size, turn. They crowd the foot and climb the sides, leaving the name and text readable.
  const puffs = [
    [-90, 370, 250, 0], [60, 405, 270, 40], [200, 365, 250, -30],
    [-105, 220, 190, 70], [275, 210, 195, -60], [-60, 80, 140, 20], [285, 50, 150, -15],
  ];
</script>

<div class="warn {outside ? effect : ''}" class:on={on && !!outside}>
  {#if outside && effect === 'recoil'}
    <!-- The run's own rim is thrown off the card and cannot settle back onto it. -->
    <svg class="rim" viewBox="0 0 360 504" aria-hidden="true">
      <g fill="none" stroke-linejoin="round">
        <path d="M150 4H24Q4 4 4 24V480Q4 500 24 500H336Q356 500 356 480V24Q356 4 336 4H210" stroke="#efe6cf" stroke-width="20" />
        <path d="M150 4H24Q4 4 4 24V480Q4 500 24 500H336Q356 500 356 480V24Q356 4 336 4H210" stroke={run.color} stroke-width="13" />
      </g>
    </svg>
  {/if}

  <div class="body">{@render children()}</div>

  {#if outside}
    <div class="over" aria-hidden="true">
      {#if effect === 'recoil'}
        <span class="seal" style:--c={run.color}>
          <img src={run.symbol.color} alt="" draggable="false" />
          <svg viewBox="0 0 120 120"><path d="M70 2L52 42L70 56L44 82L54 118" /></svg>
        </span>
      {:else if effect === 'brand'}
        <span class="sigil" style:--c={outside.color}>
          <i class="scorch"></i>
          <svg viewBox="-110 -110 220 220">
            <circle r="86" /><circle r="72" stroke-dasharray="3 9" />
            <path d="M0-108V-86M94-54L74-43M94 54L74 43M0 108V86M-94 54L-74 43M-94-54L-74-43" />
          </svg>
          <img src={outside.symbol.color} alt="" draggable="false" />
        </span>
      {:else}
        {#each puffs as [x, y, size, turn], i (i)}
          <span class="puff" style:left="{x}px" style:top="{y}px" style:width="{size}px" style:--c={outside.color} style:--turn="{turn}deg" style:--i={i}>
            <svg viewBox="0 0 100 100">
              <path d="M8 66C10 40 34 30 50 42C66 54 86 42 80 28C74 16 58 24 66 34M20 84C40 62 62 82 92 60" />
            </svg>
          </span>
        {/each}
      {/if}
    </div>
  {/if}
</div>

<style>
  .warn, .body, .over, .rim { position: absolute; inset: 0; }
  .over { pointer-events: none; }
  .body { transition: transform .25s ease-out; }
  svg { overflow: visible; }

  .rim { width: 360px; height: 504px; opacity: 0; transition: transform .35s cubic-bezier(.2, 1.8, .4, 1), opacity .15s; }
  .recoil.on .rim { opacity: 1; transform: translate(34px, -30px) rotate(9deg) scale(1.03); }
  .recoil.on .body { transform: rotate(-6deg); }
  .seal { position: absolute; left: 292px; top: -34px; width: 120px; height: 120px; display: grid; place-items: center; box-sizing: border-box; border: 8px solid var(--c); border-radius: 50%; background: #100b10; box-shadow: 0 0 0 4px #efe6cf; opacity: 0; transform: translate(-130px, 190px) scale(.6); transition: transform .35s cubic-bezier(.2, 1.7, .4, 1), opacity .15s; }
  .seal img { width: 72px; height: 72px; object-fit: contain; }
  .seal svg { position: absolute; inset: -8px; width: 120px; height: 120px; fill: none; stroke: #fff6df; stroke-width: 9; filter: none; }
  .recoil.on .seal { opacity: 1; transform: rotate(18deg); }

  .sigil { position: absolute; left: 65px; top: 14px; width: 230px; height: 230px; opacity: 0; transform: scale(1.6) rotate(-24deg); transition: transform .28s cubic-bezier(.5, 0, .75, 0), opacity .2s; }
  .sigil > * { position: absolute; inset: 0; }
  .scorch { border-radius: 50%; background: radial-gradient(circle, #080406 0 50%, #170906e6 58%, color-mix(in srgb, var(--c) 75%, transparent) 65%, #1a0a05b0 69%, transparent 72%); }
  .sigil svg { width: 100%; height: 100%; fill: none; stroke: #ffe2ad; stroke-width: 4; }
  .sigil img { inset: 55px; width: 120px; height: 120px; object-fit: contain; }
  .on .sigil { opacity: 1; transform: rotate(-8deg); }

  .puff { position: absolute; aspect-ratio: 1; opacity: 0; transform: translateY(90px) scale(.5) rotate(var(--turn)); transition: transform .3s ease-in, opacity .2s; }
  .puff::before { content: ''; position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--c) 70%, #fff) 0, color-mix(in srgb, var(--c) 88%, transparent) 30%, color-mix(in srgb, var(--c) 45%, transparent) 50%, transparent 70%); }
  .puff svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; stroke: #f4f0e6; stroke-width: 2.2; stroke-linecap: round; opacity: .75; }
  .on .puff { opacity: .95; transform: rotate(var(--turn)); transition: transform .9s cubic-bezier(.2, .8, .3, 1) calc(var(--i) * 40ms), opacity .45s calc(var(--i) * 40ms); }

  @media (prefers-reduced-motion: no-preference) {
    .recoil.on { animation: shiver .5s ease-out; }
    .warn.brand.on { animation: thud .22s .26s ease-out; }
    .fog.on { animation: shiver 1s ease-out; }
  }
  @media (prefers-reduced-motion: reduce) {
    .body, .rim, .seal, .sigil, .puff, .on .puff { transition: none; }
  }
  @keyframes shiver {
    10% { transform: translateX(-13px) rotate(-2deg); }
    22% { transform: translateX(12px) rotate(2deg); }
    36% { transform: translateX(-9px) rotate(-1.4deg); }
    52% { transform: translateX(7px) rotate(1deg); }
    70% { transform: translateX(-4px); }
    85% { transform: translateX(2px); }
  }
  @keyframes thud {
    30% { transform: translateY(12px) scale(.965); }
    65% { transform: translateY(-3px) scale(1.008); }
  }
</style>
