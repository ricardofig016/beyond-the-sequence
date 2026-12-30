<script lang="ts" module>
  export const meta = {
    title: 'Rose window',
    kind: 'cost' as const,
    note: 'Six panes set in lead, from Leaded window. A struck-through number shows the printed cost.',
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import RoseWindow from '../../parts/costs/RoseWindow.svelte';

  let { card, size }: CostProps = $props();
</script>

<RoseWindow {card} {size} />
