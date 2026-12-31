<script lang="ts" module>
  export const meta = {
    title: 'Thread seal',
    kind: 'cost' as const,
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import CaseSeal from '../../parts/costs/CaseSeal.svelte';

  let { card, size }: CostProps = $props();
</script>

<CaseSeal {card} {size} />
