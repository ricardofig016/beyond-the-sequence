<script lang="ts" module>
  export const meta = { title: 'Pennant VI' };
</script>

<script lang="ts">
  import type { HudProps } from '../../../ui/hud/model.ts';
  import PennantV from './pennant-5.svelte';

  let props: HudProps = $props();
</script>

<div class="v6">
  <PennantV {...props} />
</div>

<style>
  /* Pennant V with a narrower stats bar: Health over Stability, money over the floor. */
  .v6 :global(.hud .stats) { display: grid; grid-template-columns: auto auto; align-content: center; gap: 4px 18px; padding-block: 8px; }
  .v6 :global(.hud .stats > :first-child) { grid-row: span 2; flex-direction: column; gap: 8px; }
  .v6 :global(.hud .stats > :is(.money, .floor)) { grid-column: 2; justify-content: center; }
</style>
