<script lang="ts" module>
  export const meta = { title: 'Arched niche' };
</script>

<script lang="ts">
  import { itemTip, type HudItem } from '../../../../ui/hud/model.ts';
  import ItemArt from '../../../../ui/hud/ItemArt.svelte';
  import Uses from '../../../../ui/hud/Uses.svelte';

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
  span { --inset: 10%; --bleed: 3px; --shape: 40px 40px 3px 3px; border-radius: 40px 40px 4px 4px; border: 1px solid #c9a45c99; background: radial-gradient(ellipse at 50% 55%, #9d8c88, #4a3b47 50%, #120d12 85%); box-shadow: inset 0 3px 8px #000c, 0 3px 6px #000b; }
  button:is(:hover, :focus-visible) span { border-color: #f0cf86; }
</style>
