<script lang="ts" module>
  export const meta = {
    title: 'Spirit Body Threads',
    kind: 'cost' as const,
    note: 'Thin black lines running out from a crystal.',
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';

  let { card, size }: CostProps = $props();
</script>

<Cost {card} variant="threads" {size} />
