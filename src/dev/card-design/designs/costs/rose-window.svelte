<script lang="ts" module>
  export const meta = {
    title: 'Rose window',
    kind: 'cost' as const,
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import RoseWindow from '../../parts/costs/RoseWindow.svelte';

  let { card, size }: CostProps = $props();
</script>

<RoseWindow {card} {size} />
