<script lang="ts" module>
  export const meta = {
    title: 'Metal crests',
    kind: 'tier' as const,
  };
</script>

<script lang="ts">
  import type { TierProps } from '../../model.ts';
  import Crest from '../../parts/identity/identity-Crest.svelte';

  let { pathway, size, metal }: TierProps = $props();
</script>

<Crest {pathway} {size} {metal} />
