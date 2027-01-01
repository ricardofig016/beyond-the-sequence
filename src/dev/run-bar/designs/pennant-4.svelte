<script lang="ts" module>
  export const meta = { title: 'Pennant IV' };
</script>

<script lang="ts">
  import RunBar from '../../../ui/hud/RunBar.svelte';
  import type { HudProps } from '../../../ui/hud/model.ts';
  import { parts } from '../picks.svelte.ts';

  let props: HudProps = $props();
</script>

<RunBar {...props} {parts} />
