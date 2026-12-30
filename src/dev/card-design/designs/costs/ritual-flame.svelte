<script lang="ts" module>
  export const meta = {
    title: 'Ritual flame',
    kind: 'cost' as const,
    note: 'Spirituality as what a ritual burns. Reads as a shape even when tiny.',
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';

  let { card, size }: CostProps = $props();
</script>

<Cost {card} variant="flame" {size} />
