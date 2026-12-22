<script lang="ts">
  import { conceptMap, enterRoom, resolveRoom, startRoute } from './engine/route.ts';
  import type { Pathway } from './engine/pathways.ts';
  import type { RouteRun } from './engine/route.ts';
  import AdvancedView from './ui/AdvancedView.svelte';
  import AmbientDust from './ui/AmbientDust.svelte';
  import DeckOverlay from './ui/DeckOverlay.svelte';
  import MapView from './ui/MapView.svelte';
  import PathwaySelect from './ui/PathwaySelect.svelte';
  import RoomView from './ui/RoomView.svelte';
  import TopBar from './ui/TopBar.svelte';
  import { pathwayColors } from './ui/theme.ts';
  import { parallax } from './ui/motion.ts';

  let run = $state.raw<RouteRun | null>(null);
  let deckOpen = $state(false);

  function start(id: Pathway['id'], convergence: number) {
    run = startRoute(id, convergence);
  }

  function restart() {
    deckOpen = false;
    run = null;
  }
</script>

<div class="skyline" aria-hidden="true">
  <div class="painting sky" {@attach parallax(2, 1)}></div>
  <div class="painting distant" {@attach parallax(5, 2.5)}></div>
  <div class="painting middle" {@attach parallax(8, 4)}></div>
  <div class="painting front" {@attach parallax(14, 7)}></div>
  <div class="vignette"></div>
  <AmbientDust />
</div>

{#if run}
  <div class="run" style:--accent={pathwayColors[run.pathway.id]}>
    <TopBar {run} onDeck={() => (deckOpen = true)} onAbandon={restart} />
    <main>
      {#if run.phase === 'map'}
        <MapView {run} map={conceptMap} onEnter={(nodeId) => run && (run = enterRoom(run, nodeId))} />
      {:else if run.phase === 'room'}
        {#key run.active.id}
          <RoomView {run} onResolve={(nodeId, action) => run && (run = resolveRoom(run, nodeId, action))} />
        {/key}
      {:else}
        <AdvancedView {run} onRestart={restart} />
      {/if}
    </main>
    {#if deckOpen}
      <DeckOverlay deck={run.deck} onClose={() => (deckOpen = false)} />
    {/if}
  </div>
{:else}
  <PathwaySelect onChoose={start} />
{/if}
