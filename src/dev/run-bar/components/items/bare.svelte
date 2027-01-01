<script lang="ts" module>
  export const meta = { title: 'No frame' };
</script>

<script lang="ts">
  import { itemTip, type HudItem } from '../../model.ts';
  import ItemArt from './itemArt.svelte';
  import Uses from './Uses.svelte';

  let { item, size = 46 }: { item: HudItem; size?: number } = $props();
</script>

<button type="button" style:width="{size}px" style:height="{size}px" data-tip={itemTip(item)} aria-label={itemTip(item)}>
  <span><ItemArt {item} /></span>
  {#if item.uses}<Uses {...item.uses} />{/if}
</button>

<style>
  button { position: relative; flex: none; display: block; padding: 0; border: 0; background: none; pointer-events: auto; }
  span { position: absolute; inset: 0; transition: transform .14s cubic-bezier(.2,.8,.25,1.3); }
  button:is(:hover, :focus-visible) span { transform: translateY(-3px) scale(1.12); }
  span { --inset: 1px; --bleed: 4px; --shape: 6px; --art-filter: drop-shadow(0 2px 2px #000c); background: radial-gradient(circle, #d9c9a81c, transparent 66%); border-radius: 50%; }
</style>
