<script lang="ts" module>
  export const meta = { title: 'Pennant V' };
</script>

<script lang="ts">
  import RunBar from '../../../ui/hud/RunBar.svelte';
  import type { HudProps } from '../../../ui/hud/model.ts';
  import { parts } from '../picks.svelte.ts';
  import { snake } from '../snake.ts';

  let props: HudProps = $props();
</script>

<div class="v5" {@attach snake}>
  <RunBar {...props} {parts} />
</div>

<style>
  /* The stats bar alone sets the middle of the screen; the items are placed around it. */
  .v5 :global(.hud .field) { position: relative; display: flex; justify-content: center; margin: 0; padding: 8px 0 0; }
  .v5 :global(.hud :is(.top, .held, .items, .belt)) { display: contents; }
  .v5 :global(.hud .stats) { flex-wrap: nowrap; column-gap: 16px; }
  .v5 :global(.hud .buttons) { position: absolute; right: 18px; top: 8px; height: 62px; padding: 0; }
</style>
