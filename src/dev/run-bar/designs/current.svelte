<script lang="ts" module>
  export const meta = { title: 'Original header' };
</script>

<script lang="ts">
  import OldTopBar from '../OldTopBar.svelte';
  import { startRoute } from '../../../engine/route.ts';
  import { createDeck } from '../../../engine/deck.ts';
  import type { RouteRun } from '../../../engine/route.ts';
  import { pathways } from '../../../ui/pathwayCatalog.ts';
  import { runRules } from '../../../content/run.ts';
  import type { HudProps } from '../../../ui/hud/model.ts';

  let { hud, onDeck }: HudProps = $props();
  // The game's first header reads a run, so give it one with the lab's numbers. It has no floor, items or settings.
  const run = $derived({
    ...startRoute(runRules, pathways.find(({ id }) => id === hud.pathway.id)!, hud.convergence),
    sequence: hud.pathway.sequence, health: hud.hp, stability: hud.stability, money: hud.money,
    deck: createDeck(Array.from({ length: hud.deck }, () => 'punch')),
  } as unknown as RouteRun);
</script>

<div style:--accent={hud.pathway.color}>
  {#key hud.pathway.id}<OldTopBar {run} {onDeck} onAbandon={() => {}} />{/key}
</div>
