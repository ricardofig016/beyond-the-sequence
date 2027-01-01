<script lang="ts" module>
  export const meta = { title: 'Current' };
</script>

<script lang="ts">
  import TopBar from '../../../ui/TopBar.svelte';
  import { startRoute } from '../../../engine/route.ts';
  import { createDeck } from '../../../engine/deck.ts';
  import type { RouteRun } from '../../../engine/route.ts';
  import { pathways } from '../../../ui/pathwayCatalog.ts';
  import type { HudProps } from '../model.ts';

  let { hud, onDeck }: HudProps = $props();
  // The game's header reads a run, so give it one with the lab's numbers. It has no floor, items or settings.
  const run = $derived({
    ...startRoute(pathways.find(({ id }) => id === hud.pathway.id)!, hud.convergence),
    sequence: hud.pathway.sequence, health: hud.hp, stability: hud.stability, money: hud.money,
    deck: createDeck(Array.from({ length: hud.deck }, () => 'punch')),
  } as unknown as RouteRun);
</script>

<div style:--accent={hud.pathway.color}>
  {#key hud.pathway.id}<TopBar {run} {onDeck} onAbandon={() => {}} />{/key}
</div>
