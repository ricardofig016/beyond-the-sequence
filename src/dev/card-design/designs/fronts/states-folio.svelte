<script lang="ts" module>
  export const meta = {
    title: 'Folio (states)',
    kind: 'front' as const,
    note: 'A bound grimoire leaf. Each state has its own place: spine for pathway and Sequence, stitches for foreign, wax seal for cost, bookmarks for challenges, gilt edge for mastered.',
  };
</script>

<script lang="ts">
  import type { FrontProps } from '../../model.ts';
  import Face from '../../parts/states/states-face.svelte';

  let props: FrontProps = $props();
</script>

<Face {...props} />
