<script lang="ts">
  import Artwork from '../../Artwork.svelte';
  import type { CardModel } from '../../model.ts';

  /**
   * A 4:5 painting as wide as its parent and pinned to its top. Without a painting, the placeholder drawing
   * is centred in the part of the window that stays uncovered, `clear` px tall.
   */
  let { card, clear }: { card: CardModel; clear: number } = $props();
  const color = $derived(card.pathways[0]?.color ?? '#8b8682');
  const second = $derived(card.pathways.at(-1)?.color ?? '#5d5862');
</script>

<div class="portrait" style:--one={color} style:--two={second}>
  {#if card.art}
    <!-- Transparent cutouts are taller than 4:5, so the crop keeps their head. -->
    <Artwork {card} focus="50% 8%" />
  {:else}
    <div class="placeholder" style:height="{clear}px"><Artwork {card} /></div>
  {/if}
</div>

<style>
  .portrait {
    width: 100%;
    aspect-ratio: 4 / 5;
    background:
      radial-gradient(ellipse 55% 38% at 50% 34%, color-mix(in srgb, var(--one) 62%, #f1dfb5) 0, transparent 100%),
      radial-gradient(ellipse 90% 60% at 85% 70%, color-mix(in srgb, var(--two) 45%, transparent), transparent),
      repeating-conic-gradient(from 0deg at 50% 34%, #ffffff0a 0 4deg, transparent 4deg 12deg),
      linear-gradient(#2b2233, #0c090f);
  }
  .placeholder { display: flex; align-items: center; padding: 0 12%; box-sizing: border-box; filter: drop-shadow(0 6px 8px #000c); }
</style>
