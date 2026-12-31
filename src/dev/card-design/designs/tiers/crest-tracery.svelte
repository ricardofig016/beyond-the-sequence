<script lang="ts" module>
  export const meta = { title: 'Gothic tracery', kind: 'tier' as const };
</script>

<script lang="ts">
  import { tierOf } from '../../../../ui/card/paint.ts';
  import SequenceCrest from '../../../../ui/card/SequenceCrest.svelte';
  import type { TierProps } from '../../model.ts';
  import { tierPaint } from '../../parts/metals.ts';

  let { pathway, size, metal = 'muted' }: TierProps = $props();
</script>

<SequenceCrest {pathway} {size} paint={tierPaint(metal, tierOf(pathway.sequence), pathway.color)} />
