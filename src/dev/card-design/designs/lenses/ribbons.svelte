<script lang="ts" module>
  export const meta = { title: 'Ribbons', kind: 'lens' as const };
</script>

<script lang="ts">
  import ChallengeLens from '../../../../ui/ChallengeLens.svelte';
  import type { LensProps } from '../../model.ts';

  let { value, onread }: LensProps = $props();
</script>

<ChallengeLens {value} {onread} />
