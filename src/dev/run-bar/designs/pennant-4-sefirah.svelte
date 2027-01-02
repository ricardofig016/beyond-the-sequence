<script lang="ts" module>
  export const meta = { title: 'Pennant IV Sefirah' };
</script>

<script lang="ts">
  import RunBar from '../../../ui/hud/RunBar.svelte';
  import type { HudProps } from '../../../ui/hud/model.ts';
  import { pathways } from '../../../ui/pathwayCatalog.ts';
  import { parts } from '../picks.svelte.ts';

  let props: HudProps = $props();
  const sefirah = $derived(pathways.find(({ id }) => id === props.hud.pathway.id)!.sefirah);
  const watermark = $derived(new URL(`../../../art/sefirot/${sefirah}/line.webp`, import.meta.url).href);
</script>

<div class="sefirah">
  <RunBar {...props} {parts} {watermark} />
</div>

<style>
  .sefirah { display: contents; }
  /* Pennant IV with the pathway's Sefirah as its watermark. The disc fills its file, so it is drawn narrower than a pathway symbol. */
  .sefirah :global(.watermark) { top: 68%; width: 105px; }
</style>
