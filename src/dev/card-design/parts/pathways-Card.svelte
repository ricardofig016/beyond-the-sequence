<script lang="ts">
  // The outside-run warning, laid over a 360x504 front. A card with no `outside` pathway gets nothing.
  import type { Snippet } from 'svelte';
  import type { PathwayRef } from '../model.ts';

  interface Props {
    children: Snippet;
    /** The pathway shown on a card from outside the run. */
    outside?: PathwayRef;
    /** Hovered, focused or held. */
    on: boolean;
  }
  let { children, outside, on }: Props = $props();

</script>

<div class="warn" class:on={on && !!outside}>
  <div class="body">{@render children()}</div>

  {#if outside}
    <div class="over" aria-hidden="true">
      <span class="sigil" style:--c={outside.color}>
        <i class="scorch"></i>
        <svg viewBox="-110 -110 220 220">
          <circle r="86" /><circle r="72" stroke-dasharray="3 9" />
          <path d="M0-108V-86M94-54L74-43M94 54L74 43M0 108V86M-94 54L-74 43M-94-54L-74-43" />
        </svg>
        <img src={outside.symbol.color} alt="" draggable="false" />
      </span>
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

  @media (prefers-reduced-motion: no-preference) {
    .warn.on { animation: thud .22s .26s ease-out; }
  }
  @media (prefers-reduced-motion: reduce) {
    .sigil { transition: none; }
  }
  @keyframes thud {
    30% { translate: 0 12px; scale: .965; }
    65% { translate: 0 -3px; scale: 1.008; }
  }
</style>
