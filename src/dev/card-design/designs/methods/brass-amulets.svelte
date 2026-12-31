<script lang="ts" module>
  export const meta = { title: 'Brass amulets', kind: 'method' as const };
</script>

<script lang="ts">
  import type { MethodProps } from '../../model.ts';
  import Token from '../../parts/occult/occult-Token.svelte';

  let { method }: MethodProps = $props();
</script>

<Token {method} look="amulet" />
