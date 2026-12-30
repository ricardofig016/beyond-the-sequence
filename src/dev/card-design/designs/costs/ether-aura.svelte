<script lang="ts" module>
  export const meta = {
    title: 'Ether Body aura',
    kind: 'cost' as const,
    note: 'A healthy aura is thick and bright, an exhausted one thin and dark. Wiki: Soul, Ether Body.',
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import Cost from '../../parts/identity/identity-Cost.svelte';

  let { card, size }: CostProps = $props();
</script>

<Cost {card} variant="aura" {size} />
