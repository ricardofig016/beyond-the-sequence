<script lang="ts" module>
  export const meta = {
    title: 'Metal crests',
    kind: 'tier' as const,
    note: 'The first attempt: circle, octagon, sunburst, then wings, with a crown at Sequence 1. Gems count the step inside a tier.',
  };
</script>

<script lang="ts">
  import type { TierProps } from '../../model.ts';
  import Crest from '../../parts/identity/identity-Crest.svelte';

  let { pathway, size }: TierProps = $props();
</script>

<Crest {pathway} {size} />
