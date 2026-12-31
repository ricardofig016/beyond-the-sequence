<script lang="ts">
  import Crest from '../../designs/tiers/crest-tracery.svelte';
  import type { PathwayRef } from '../../model.ts';

  /** The pathway at the foot, where Reliquary hung its seal. A generic card keeps the place with a plain stud. */
  let { pathway }: { pathway?: PathwayRef } = $props();
</script>

{#if pathway}
  <div title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}"><Crest {pathway} size={62} /></div>
{:else}
  <svg viewBox="-37 -37 74 74" width="62" height="62" aria-hidden="true">
    <circle r="24" fill="#4a4541" stroke="#120c08" stroke-width="3" />
    <circle r="18" fill="none" stroke="#bbb4ab" stroke-width="1.5" />
    <path d="M0-15L13 7.5H-13ZM0 15L-13-7.5H13Z" fill="none" stroke="#bbb4ab" stroke-width="1.5" />
  </svg>
{/if}

<style>
  div, svg { display: block; width: 62px; height: 62px; }
</style>
