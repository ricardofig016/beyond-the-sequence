<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children, scale }: { children: Snippet; scale?: number } = $props();
</script>

<!-- A face is laid out once at 360×504 and scaled as a whole, so text never rewraps between sizes.
     Set the size with `scale`, or with `--card-scale` on an ancestor. -->
<div class="card-box" style:--card-scale={scale}>
  <div class="card-face">{@render children()}</div>
</div>

<style>
  .card-box {
    position: relative;
    flex: none;
    width: calc(360px * var(--card-scale, 0.5));
    height: calc(504px * var(--card-scale, 0.5));
  }

  /* Inherited text settings are reset so the surrounding page cannot change the layout. */
  .card-face {
    position: absolute;
    top: 0;
    left: 0;
    width: 360px;
    height: 504px;
    transform: scale(var(--card-scale, 0.5));
    transform-origin: 0 0;
    font: 400 24px/1.25 var(--font-body);
    letter-spacing: normal;
    word-spacing: normal;
    text-align: left;
    text-indent: 0;
    text-transform: none;
    white-space: normal;
    color: var(--ink);
    text-size-adjust: none;
  }
</style>
