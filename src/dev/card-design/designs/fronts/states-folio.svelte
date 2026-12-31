<script lang="ts" module>
  export const meta = {
    title: 'Folio (states)', group: 'Books and files',
    kind: 'front' as const,
  };
</script>

<script lang="ts">
  import type { FrontProps } from '../../model.ts';
  import Face from '../../parts/states/states-face.svelte';

  let props: FrontProps = $props();
</script>

<Face {...props} />
