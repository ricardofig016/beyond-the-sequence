<script lang="ts" module>
  export const meta = {
    title: 'Spirit Vision',
    kind: 'cost' as const,
    note: 'An open eye in an astrological dial.',
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';

  let { card, size }: CostProps = $props();
</script>

<Cost {card} variant="eye" {size} />
