<script lang="ts">
  import type { PathwayRef } from '../../model.ts';
  import Crest from '../../designs/tiers/crest-tracery.svelte';
  import { GENERIC } from '../palette.ts';

  /** The pathway on a silk marker, grey and short for generic cards. */
  let { pathway }: { pathway: PathwayRef | undefined } = $props();
  const label = $derived(pathway ? `${pathway.name}, Sequence ${pathway.sequence} ${pathway.sequenceName}` : 'Generic');
</script>

<div class="marker" class:generic={!pathway} style:--path={pathway?.color ?? GENERIC} role="img" aria-label={label} title={pathway ? undefined : 'Generic'}>
  <i></i>
  {#if pathway}<Crest {pathway} size={64} />{/if}
</div>

<style>
  .marker { position: relative; width: 52px; height: 134px; }
  .generic { height: 92px; }
  i { position: absolute; inset: 0; background: #160d09; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%); }
  i::after { content: ''; position: absolute; inset: 3px; background: linear-gradient(90deg, #0004, #fff3 40%, #0003), var(--path); border-inline: 3px double #f3e7c6; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%); }
  .marker :global(svg) { position: absolute; left: -6px; top: 40px; }
</style>
