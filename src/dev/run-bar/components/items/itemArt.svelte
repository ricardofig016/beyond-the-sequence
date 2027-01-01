<script lang="ts">
  import type { HudItem } from '../../model.ts';

  /** An item's art, fitted inside whatever square holds it. Every frame uses this. */
  let { item }: { item: HudItem } = $props();
</script>

<img class:painting={item.painting} src={item.image} alt="" draggable="false" />

<style>
  img { position: absolute; inset: var(--inset, 8%); width: calc(100% - 2 * var(--inset, 8%)); height: calc(100% - 2 * var(--inset, 8%)); object-fit: contain; filter: var(--art-filter, brightness(1.12) drop-shadow(0 0 1px #f1e4c255) drop-shadow(0 2px 2px #000c)); }
  .painting { inset: var(--bleed, 4%); width: calc(100% - 2 * var(--bleed, 4%)); height: calc(100% - 2 * var(--bleed, 4%)); object-fit: cover; border-radius: var(--shape, 50%); }
</style>
