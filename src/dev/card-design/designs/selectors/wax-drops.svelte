<script lang="ts" module>
  export const meta = { title: 'Wax drops', kind: 'selector' as const };
</script>

<script lang="ts">
  import type { SelectorProps } from '../../model.ts';
  import WaxDrops from '../../parts/selectors/WaxDrops.svelte';

  let { card, challenge, onchallenge }: SelectorProps = $props();
</script>

<WaxDrops {card} {challenge} {onchallenge} />
