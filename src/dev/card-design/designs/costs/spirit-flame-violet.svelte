<script lang="ts" module>
  export const meta = { title: 'Violet spirit flame', kind: 'cost' as const };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import Flame from '../../parts/artfirst/Flame.svelte';

  let { card, size }: CostProps = $props();
</script>

<Flame {card} {size} tone="violet" />
