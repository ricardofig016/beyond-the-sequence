<script lang="ts" module>
  export const meta = { title: 'Crimson moon VI' };
</script>

<script lang="ts">
  import CrimsonMoon from '../../../../ui/hud/CrimsonMoon.svelte';
  import type { ConvergenceProps } from '../../../../ui/hud/model.ts';

  let props: ConvergenceProps = $props();
</script>

<CrimsonMoon {...props} />
