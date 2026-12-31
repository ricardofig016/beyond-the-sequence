<script lang="ts" module>
  export const meta = {
    title: 'Aureole framed', group: 'Aureole',
    kind: 'front' as const,
  };
</script>

<script lang="ts">
  import type { FrontProps } from '../../model.ts';
  import Aureole from '../../parts/plain-art/Aureole.svelte';

  let props: FrontProps = $props();
</script>

<Aureole {...props} framed />
