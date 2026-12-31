<script lang="ts">
  import type { InvestigationMethod } from '../../model.ts';
  import Token from '../../../../ui/card/MethodToken.svelte';

  /** Brass amulets on one cord, the middle one swung aside. */
  let { methods }: { methods: InvestigationMethod[] } = $props();
</script>

<div>
  {#each methods as method (method)}<Token {method} look="amulet" />{/each}
</div>

<style>
  div { position: relative; isolation: isolate; display: grid; gap: 5px; justify-items: center; width: 44px; }
  div::before { content: ''; position: absolute; left: 21px; top: -16px; bottom: 16px; width: 3px; background: #d8c08a; box-shadow: 0 0 0 1px #1d1207; z-index: -1; }
  div :global(span:nth-child(2)) { translate: 9px 0; }
</style>
