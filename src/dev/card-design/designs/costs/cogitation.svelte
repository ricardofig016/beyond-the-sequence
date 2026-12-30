<script lang="ts" module>
  export const meta = {
    title: 'Cogitation',
    kind: 'cost' as const,
    note: 'The imagined sphere a Beyonder concentrates on.',
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';

  let { card, size }: CostProps = $props();
</script>

<Cost {card} variant="cogitation" {size} />
