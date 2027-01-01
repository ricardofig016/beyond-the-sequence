<script lang="ts">
  import { conceptMap, enterRoom, MAX_HEALTH, MAX_STABILITY, resolveRoom, startRoute } from './engine/route.ts';
  import type { Pathway } from './content/pathways.ts';
  import type { RouteRun } from './engine/route.ts';
  import AdvancedView from './ui/AdvancedView.svelte';
  import AmbientDust from './ui/AmbientDust.svelte';
  import DeckOverlay from './ui/DeckOverlay.svelte';
  import { stability } from './ui/hud/colours.ts';
  import type { HudModel } from './ui/hud/model.ts';
  import RunBar from './ui/hud/RunBar.svelte';
  import MapView from './ui/MapView.svelte';
  import PathwaySelect from './ui/PathwaySelect.svelte';
  import RoomView from './ui/RoomView.svelte';
  import Tooltips from './ui/Tooltips.svelte';
  import SettingsDialog from './ui/SettingsDialog.svelte';
  import { parallax } from './ui/motion.ts';
  import { pathwayRef } from './ui/theme.ts';

  let run = $state.raw<RouteRun | null>(null);
  let deckOpen = $state(false);
  let settingsOpen = $state(false);

  const hud = $derived<HudModel | null>(run && {
    pathway: pathwayRef(run.pathway, run.sequence),
    convergence: run.convergence,
    hp: run.health,
    maxHp: MAX_HEALTH,
    stability: run.stability,
    maxStability: MAX_STABILITY,
    stabilityColour: stability,
    money: run.money,
    floor: run.floor,
    deck: run.deck.length,
    // A run cannot pick anything up yet.
    items: [],
    consumables: [],
  });

  function start(pathway: Pathway, convergence: number) {
    run = startRoute(pathway, convergence);
  }

  function restart() {
    deckOpen = false;
    settingsOpen = false;
    run = null;
  }
</script>

<Tooltips />

<div class="skyline" aria-hidden="true">
  <div class="painting sky" {@attach parallax(2, 1)}></div>
  <div class="painting distant" {@attach parallax(5, 2.5)}></div>
  <div class="painting middle" {@attach parallax(8, 4)}></div>
  <div class="painting front" {@attach parallax(14, 7)}></div>
  <div class="vignette"></div>
  <AmbientDust />
</div>

{#if run && hud}
  <div class="run" style:--accent={run.pathway.color}>
    <header>
      <RunBar {hud} onDeck={() => (deckOpen = true)} onSettings={() => (settingsOpen = true)} />
    </header>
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
      <DeckOverlay deck={run.deck} pathway={run.pathway} onClose={() => (deckOpen = false)} />
    {/if}
    {#if settingsOpen}
      <SettingsDialog onAbandon={restart} onClose={() => (settingsOpen = false)} />
    {/if}
  </div>
{:else}
  <PathwaySelect onChoose={start} />
{/if}

<style>
  /* Stays at the top while the page scrolls under it. Only the bar's own parts take the pointer. */
  header {
    position: sticky;
    top: 0;
    z-index: 10;
    pointer-events: none;
  }

  /* A soft shade, so that whatever scrolls behind the bar fades away instead of tangling with it. */
  header::before {
    content: '';
    position: absolute;
    inset: 0 0 -1.5rem;
    z-index: -1;
    background: linear-gradient(#0c0a0f 45%, #0c0a0fd9 70%, transparent);
  }
</style>
