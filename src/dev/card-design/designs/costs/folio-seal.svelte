<script lang="ts" module>
  export const meta = {
    title: 'Cracked wax seal',
    kind: 'cost' as const,
    note: 'Violet wax from Folio. It cracks when you cannot pay and tags a changed cost with the old one.',
  };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import FolioSeal from '../../parts/costs/FolioSeal.svelte';

  let { card, size }: CostProps = $props();
</script>

<span style:display="block" style:padding-right="{card.cost === card.baseCost ? 0 : size * .55}px"><FolioSeal {card} {size} /></span>
