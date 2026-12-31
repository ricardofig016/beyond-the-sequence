<script lang="ts" module>
  export type Effect = 'fog' | 'fogbrand' | 'brand';
</script>

<script lang="ts">
  // The outside-run warning, laid over a 360x504 front. A card with no `outside` pathway gets nothing.
  import type { Snippet } from 'svelte';
  import type { PathwayRef } from '../model.ts';

  interface Props {
    children: Snippet;
    /** The pathway shown on a card from outside the run. */
    outside?: PathwayRef;
    effect: Effect;
    /** Hovered, focused or held. */
    on: boolean;
  }
  let { children, outside, effect, on }: Props = $props();

  // x, y, size, turn. They crowd the foot and climb the sides, leaving the name and text readable.
  const puffs = [
    [-90, 370, 250, 0], [60, 405, 270, 40], [200, 365, 250, -30],
    [-105, 220, 190, 70], [275, 210, 195, -60], [-60, 80, 140, 20], [285, 50, 150, -15],
  ];
</script>

{#snippet sigil(color: string, symbol: string)}
  <span class="sigil" style:--c={color}>
    <i class="scorch"></i>
    <svg viewBox="-110 -110 220 220">
      <circle r="86" /><circle r="72" stroke-dasharray="3 9" />
      <path d="M0-108V-86M94-54L74-43M94 54L74 43M0 108V86M-94 54L-74 43M-94-54L-74-43" />
    </svg>
    <img src={symbol} alt="" draggable="false" />
  </span>
{/snippet}

<div class="warn {outside ? effect : ''}" class:on={on && !!outside}>
  <div class="body">{@render children()}</div>

  {#if outside}
    <div class="over" aria-hidden="true">
      {#if effect !== 'brand'}
        {#each puffs as [x, y, size, turn], i (i)}
          <span class="puff" style:left="{x}px" style:top="{y}px" style:width="{size}px" style:--c={outside.color} style:--turn="{turn}deg" style:--i={i}>
            <svg viewBox="0 0 100 100">
              <path d="M8 66C10 40 34 30 50 42C66 54 86 42 80 28C74 16 58 24 66 34M20 84C40 62 62 82 92 60" />
            </svg>
          </span>
        {/each}
      {/if}
      <!-- After the fog, so the brand stays crisp on top of it. -->
      {#if effect !== 'fog'}
        {@render sigil(outside.color, outside.symbol.color)}
      {/if}
    </div>
  {/if}
</div>

<style>
  .warn, .body, .over { position: absolute; inset: 0; }
  .over { pointer-events: none; }
  svg { overflow: visible; }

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
    .brand.on { animation: thud .22s .26s ease-out; }
    .fog.on { animation: shiver 1s ease-out; }
    .fogbrand.on { animation: shiver 1s ease-out, thud .22s .26s ease-out; }
  }
  @media (prefers-reduced-motion: reduce) {
    .sigil, .puff, .on .puff { transition: none; }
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
    30% { translate: 0 12px; scale: .965; }
    65% { translate: 0 -3px; scale: 1.008; }
  }
</style>
