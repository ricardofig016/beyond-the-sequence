<script lang="ts" module>
  export const meta = {
    title: 'Thread seal',
    kind: 'cost' as const,
    note: 'Red wax with spirit threads coiling off it, from Case file. A struck-through number shows the printed cost.',
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import CaseSeal from '../../parts/costs/CaseSeal.svelte';

  let { card, size }: CostProps = $props();
</script>

<CaseSeal {card} {size} />
