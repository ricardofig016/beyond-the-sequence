<script lang="ts" module>
  export const meta = { title: 'Glass tubes VI' };
</script>

<script lang="ts">
  import VitalTubes from '../../../../ui/hud/VitalTubes.svelte';
  import type { VitalsProps } from '../../../../ui/hud/model.ts';

  let props: VitalsProps = $props();
</script>

<VitalTubes {...props} />
