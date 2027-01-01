<script lang="ts">
  import type { Snippet } from 'svelte';

  /** A slice of the game screen: the city behind, the design on top. */
  let { height, children }: { height: number; children: Snippet } = $props();
</script>

<div class="stage" style:height="{height}px">
  <div class="painting sky"></div>
  <div class="painting distant"></div>
  <div class="painting middle"></div>
  <div class="painting front"></div>
  <div class="shade"></div>
  {@render children()}
</div>

<style>
  /* Full window width, so every design is judged at the size the game would draw it. */
  .stage { position: relative; isolation: isolate; overflow: hidden; width: 100vw; margin-inline: calc(50% - 50vw); border-block: 1px solid var(--line); }
  .painting, .shade { inset: 0; z-index: -1; }
  .shade { position: absolute; background: radial-gradient(ellipse, #090710bc 10%, #100c1840 65%, #07060abf); }
</style>
