<script lang="ts">
  import { createRun, endTurn } from './engine/run';

  let run = $state(createRun(42));
</script>

<main>
  <h1>Beyond the Sequence</h1>
  <p>Health {run.health} · Stability {run.stability} · Money {run.money}</p>
  <p>Turn {run.turn} · Spirituality {run.spirituality}</p>

  <h2>Hand</h2>
  <ul>
    {#each run.hand as card (card.id)}
      <li>{card.name} (cost {card.cost})</li>
    {:else}
      <li>No cards</li>
    {/each}
  </ul>

  <button onclick={() => (run = endTurn(run))}>End turn</button>
</main>

<style>
  main {
    font-family: system-ui, sans-serif;
    max-width: 40rem;
    margin: 2rem auto;
  }
</style>
