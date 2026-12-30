<script lang="ts" module>
  export const meta = {
    title: 'Wall of spirituality',
    kind: 'cost' as const,
    note: 'The dome raised with a silver dagger before a ritual. Reads as a helmet or bell when tiny. Wiki: Ritualistic Magic.',
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import Cost from '../../parts/identity/identity-Cost.svelte';

  let { card, size }: CostProps = $props();
</script>

<Cost {card} variant="wall" {size} />
