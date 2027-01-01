<script lang="ts">
  import type { HudItem } from '../../model.ts';

  /** An item's art, fitted inside whatever square holds it. Every frame uses this. */
  let { item }: { item: HudItem } = $props();
  // Long thin objects lie on the diagonal, where a square has the most room, so they don't look tiny.
  let slim = $state(false);
  const measure = (image: HTMLImageElement) => (slim = !item.painting && image.naturalWidth / image.naturalHeight < .7);
</script>

<img class:painting={item.painting} class:slim src={item.image} alt="" draggable="false"
  onload={(event) => measure(event.currentTarget as HTMLImageElement)} />

<style>
  img { position: absolute; inset: var(--inset, 8%); width: calc(100% - 2 * var(--inset, 8%)); height: calc(100% - 2 * var(--inset, 8%)); object-fit: contain; filter: drop-shadow(0 0 1.5px #f1e4c2aa) drop-shadow(0 2px 2px #000c); }
  .slim { rotate: 38deg; scale: 1.14; }
  .painting { inset: var(--bleed, 4%); width: calc(100% - 2 * var(--bleed, 4%)); height: calc(100% - 2 * var(--bleed, 4%)); object-fit: cover; border-radius: var(--shape, 50%); }
</style>
