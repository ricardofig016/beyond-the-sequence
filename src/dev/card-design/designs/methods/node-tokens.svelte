<script lang="ts" module>
  export const meta = { title: 'Node tokens', kind: 'method' as const };
</script>

<script lang="ts">
  import type { MethodProps } from '../../model.ts';
  import Method from '../../parts/challenges/challenges-Method.svelte';

  let { method }: MethodProps = $props();
</script>

<Method {method} size={44} />
