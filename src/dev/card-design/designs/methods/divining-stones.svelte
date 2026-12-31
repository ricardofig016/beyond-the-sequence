<script lang="ts" module>
  export const meta = { title: 'Divining stones', kind: 'method' as const };
</script>

<script lang="ts">
  import type { MethodProps } from '../../model.ts';
  import Token from '../../../../ui/card/MethodToken.svelte';

  let { method }: MethodProps = $props();
</script>

<Token {method} look="stone" />
