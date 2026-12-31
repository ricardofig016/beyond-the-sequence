<script lang="ts" module>
  export const meta = {
    title: 'Spirit pendulum',
    kind: 'cost' as const,
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import Cost from '../../parts/identity/identity-Cost.svelte';

  let { card, size }: CostProps = $props();
</script>

<Cost {card} variant="pendulum" {size} />
