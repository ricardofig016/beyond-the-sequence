<script lang="ts" module>
  export const meta = {
    title: 'Spirit flame',
    kind: 'cost' as const,
    note: 'A cold teal flame that gutters to grey when you cannot pay. Used by Keyhole and Mirror shard.',
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import Flame from '../../parts/artfirst/Flame.svelte';

  let { card, size }: CostProps = $props();
</script>

<Flame {card} {size} />
