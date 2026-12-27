<script lang="ts" module>
  export const meta = {
    title: 'Pathway emblem',
    kind: 'back' as const,
    note: 'Takes the colour and symbol of the pathway being played. Change the first pathway to see it.',
  };
</script>

<script lang="ts">
  import type { BackProps } from '../../model.ts';
  import { GENERIC } from '../../parts/palette.ts';

  let { pathway }: BackProps = $props();
</script>

<div style:--path={pathway?.color ?? GENERIC}>
  <svg viewBox="0 0 360 504" aria-hidden="true" fill="none" stroke="currentColor">
    {#each Array(40) as _, i (i)}<path d="M180 252V{i % 2 ? -60 : 20}" transform="rotate({i * 9} 180 252)" opacity=".18" stroke-width={i % 2 ? 1 : 5} />{/each}
    <path d="M30 14H330L346 30V474L330 490H30L14 474V30Z" stroke-width="2" />
    <path d="M180 34L326 252L180 470L34 252Z" stroke-width="1.5" />
    <circle cx="180" cy="252" r="104" fill="#120d12" stroke-width="4" /><circle cx="180" cy="252" r="92" stroke-width="1" />
  </svg>
  {#if pathway}<img src={pathway.symbol.color} alt={pathway.name} draggable="false" />{/if}
</div>

<style>
  div { position: relative; width: 360px; height: 504px; overflow: hidden; border: 6px solid var(--path); border-radius: 18px; color: color-mix(in srgb, var(--path) 70%, #f0dcae); background: radial-gradient(circle, color-mix(in srgb, var(--path) 40%, #1b121b), #0d090d 75%); }
  svg { position: absolute; left: -6px; top: -6px; width: 360px; height: 504px; }
  img { position: absolute; left: 89px; top: 161px; width: 170px; height: 170px; object-fit: contain; }
</style>
