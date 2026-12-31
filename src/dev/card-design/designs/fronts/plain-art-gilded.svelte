<script lang="ts" module>
  export const meta = { title: 'Aureole gilded', group: 'Aureole', kind: 'front' as const };
</script>

<script lang="ts">
  import Gilded from '../../parts/plain-art/Gilded.svelte';
  import type { FrontProps } from '../../model.ts';

  let props: FrontProps = $props();
</script>

<Gilded {...props} />
