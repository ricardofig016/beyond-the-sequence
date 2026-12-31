<script lang="ts" module>
  export const meta = { title: 'Sealed drops', kind: 'selector' as const };
</script>

<script lang="ts">
  import type { SelectorProps } from '../../model.ts';
  import Drops from '../../parts/occult/occult-Drops.svelte';

  let { card, challenge, onchallenge }: SelectorProps = $props();
</script>

<Drops {card} {challenge} {onchallenge} look="wax" />
