<script lang="ts" module>
  export const meta = { title: 'Dark spirit flame', kind: 'cost' as const, everyPathway: true };
</script>

<script lang="ts">
  import type { CostProps } from '../../model.ts';
  import Flame from '../../../../ui/card/SpiritFlame.svelte';

  let { card, size }: CostProps = $props();
</script>

<Flame {card} {size} tone="dark" />
