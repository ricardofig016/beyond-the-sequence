<script lang="ts" module>
  export const meta = { title: 'Card pile II' };
</script>

<script lang="ts">
  import CardPile from '../../../../ui/hud/CardPile.svelte';
  import type { DeckProps } from '../../../../ui/hud/model.ts';

  let props: DeckProps = $props();
</script>

<CardPile {...props} />
