<script lang="ts">
  import CardArt from '../../ui/CardArt.svelte';
  import type { CardModel } from './model.ts';

  /** Fills its parent. `focus` is the CSS object-position of a supplied image. */
  let { card, focus = '50% 35%' }: { card: CardModel; focus?: string } = $props();
</script>

{#if card.art}
  <img src={card.art} alt="" draggable="false" style:object-position={focus} />
{:else}
  <CardArt id={card.id} />
{/if}

<style>
  img { display: block; width: 100%; height: 100%; object-fit: cover; }
</style>
