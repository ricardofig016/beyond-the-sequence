<script lang="ts">
  import { conceptMap, enterRoom, MAX_HEALTH, nodeStatus, pathways, resolveRoom, REST_HEALING, startRoute } from './engine/route';
  import type { MapNode, RouteRun } from './engine/route';

  let run = $state.raw<RouteRun | null>(null);

  function move(nodeId: string) {
    if (run) run = enterRoom(run, nodeId);
  }

  function finish(nodeId: string, action: 'rest' | 'clear') {
    if (run) run = resolveRoom(run, nodeId, action);
  }
</script>

{#snippet branch(node: MapNode, active: Extract<RouteRun, { phase: 'map' }>)}
  {@const status = nodeStatus(active, node)}
  <li>
    {#if status === 'available'}
      <button onclick={() => move(node.id)}>{node.name}</button>
    {:else}
      <span aria-current={status === 'current' ? 'location' : undefined}>
        {node.name} ({status})
      </span>
    {/if}
    {#if node.children.length}
      <ul>
        {#each node.children as child (child.id)}
          {@render branch(child, active)}
        {/each}
      </ul>
    {/if}
  </li>
{/snippet}

<main>
  <h1>{run ? `${run.pathway.name} Pathway` : 'Beyond the Sequence'}</h1>

  {#if run}
    <h2>Sequence {run.sequence}: {run.pathway.sequences[run.sequence]}</h2>
    <p aria-live="polite">Health {run.health}/{MAX_HEALTH} · Stability {run.stability} · Money {run.money}</p>
    {#if run.phase === 'map'}
      <p>Current node: {run.current.name}. Choose a connected room.</p>
      <ul class="map" aria-label="Sequence map">
        {@render branch(conceptMap, run)}
      </ul>
    {:else if run.phase === 'room'}
      {@const active = run.active}
      <h3>{active.name}</h3>
      {#if active.room.kind === 'safe-haven'}
        <button onclick={() => finish(active.id, 'rest')}>Rest (restore up to {REST_HEALING} Health)</button>
      {:else}
        <p>Placeholder room. No challenge rules yet.</p>
        {#if active.room.healthCost}
          <p>Clearing this room costs {active.room.healthCost} Health.</p>
        {/if}
        <button onclick={() => finish(active.id, 'clear')}>Clear room</button>
      {/if}
    {:else}
      <p>Sequence 9 complete. The prototype ends here.</p>
    {/if}
    <button onclick={() => (run = null)}>Choose another pathway</button>
  {:else}
    <h2>Choose a pathway</h2>
    <div class="pathways">
      {#each pathways as pathway (pathway.id)}
        <button onclick={() => (run = startRoute(pathway.id))}>{pathway.name}</button>
      {/each}
    </div>
  {/if}
</main>

<style>
  main {
    font-family: system-ui, sans-serif;
    max-width: 40rem;
    margin: 3rem auto;
    padding: 0 1rem;
  }

  .pathways {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  button {
    font: inherit;
    padding: 0.35rem 0.7rem;
  }

  .map, .map ul {
    list-style: none;
    padding-left: 1.25rem;
  }

  .map {
    padding-left: 0;
  }

  .map ul {
    border-left: 1px solid #999;
    margin-left: 0.5rem;
  }

  .map li {
    margin-block: 0.5rem;
  }

  [aria-current] {
    font-weight: bold;
  }
</style>
