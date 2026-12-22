<script lang="ts">
  import gsap from 'gsap';
  import { untrack } from 'svelte';
  import { MAX_HEALTH } from '../engine/route.ts';
  import type { RouteRun } from '../engine/route.ts';

  let { run, onDeck, onAbandon }: { run: RouteRun; onDeck: () => void; onAbandon: () => void } = $props();

  // Shown values trail the run's values so changes count up or down instead of jumping.
  const shown = $state(untrack(() => ({ health: run.health, stability: run.stability, money: run.money })));
  let healthEl: HTMLElement;

  $effect(() => {
    const target = { health: run.health, stability: run.stability, money: run.money };
    const previous = untrack(() => shown.health);
    if (target.health !== previous) {
      const color = target.health > previous ? '#7fd68a' : '#ff5a5a';
      gsap.fromTo(healthEl, { color, scale: 1.35 }, { color: 'inherit', overwrite: 'auto', scale: 1, duration: 0.5, ease: 'power2.out' });
    }
    const tween = gsap.to(shown, {
      ...target, duration: 0.5, ease: 'power2.out', snap: { health: 1, stability: 1, money: 1 },
    });
    return () => tween.kill();
  });
</script>

<header class="bar">
  <div class="identity">
    <span class="pathway">{run.pathway.name} Pathway</span>
    <span class="sequence">Sequence {run.sequence} · {run.pathway.sequences[run.sequence]} · Convergence {run.convergence}</span>
  </div>

  <dl class="resources" aria-live="polite">
    <div class="resource health" title="Health">
      <dt><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.2-8-11.2A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8 2.8C20 15.8 12 21 12 21z" /></svg><span class="sr">Health</span></dt>
      <dd><span bind:this={healthEl} class="value">{shown.health}</span>/{MAX_HEALTH}</dd>
    </div>
    <div class="resource stability" title="Stability">
      <dt><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" fill="#0c0a0f" /></svg><span class="sr">Stability</span></dt>
      <dd>{shown.stability}</dd>
    </div>
    <div class="resource money" title="Money">
      <dt><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="5" fill="none" stroke="#0c0a0f" stroke-width="1.2" /></svg><span class="sr">Money</span></dt>
      <dd>{shown.money}</dd>
    </div>
  </dl>

  <div class="actions">
    <button class="deck" onclick={onDeck} title="View deck">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="7" y="3" width="12" height="16" rx="1.5" />
        <rect x="4" y="5" width="12" height="16" rx="1.5" />
      </svg>
      <span class="sr">Deck,</span>
      <span class="count">{run.deck.length}</span>
      <span class="sr">cards</span>
    </button>
    <button class="btn ghost" onclick={onAbandon}>Abandon run</button>
  </div>
</header>

<style>
  .bar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 1rem;
    padding: 0.6rem 1.5rem;
    background: linear-gradient(#1b151e, #120e14);
    border-bottom: 1px solid var(--line);
    box-shadow: 0 4px 20px rgb(0 0 0 / 0.6);
  }

  .identity {
    display: flex;
    flex-direction: column;
  }

  .pathway {
    font-family: var(--font-display);
    font-size: 1.05rem;
    color: color-mix(in srgb, var(--accent) 78%, white);
    letter-spacing: 0.06em;
  }

  .sequence {
    font-style: italic;
    color: var(--muted);
    font-size: 0.95rem;
  }

  .resources {
    display: flex;
    gap: 1.75rem;
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.1rem;
  }

  .resource {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  dt {
    width: 1.5rem;
    height: 1.5rem;
  }

  dt svg {
    width: 100%;
    height: 100%;
    fill: var(--tint);
    filter: drop-shadow(0 0 4px color-mix(in srgb, var(--tint) 50%, transparent));
  }

  dd {
    margin: 0;
  }

  .value {
    display: inline-block;
  }

  .health {
    --tint: var(--health);
  }

  .stability {
    --tint: var(--stability);
  }

  .money {
    --tint: var(--money);
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 1rem;
  }

  .actions .btn {
    padding: 0.45rem 0.9rem;
    font-size: 0.7rem;
  }

  .deck {
    position: relative;
    width: 3rem;
    height: 3rem;
    padding: 0;
    background: none;
    border: none;
    cursor: pointer;
    transition: transform 0.2s;
  }

  .deck:hover {
    transform: translateY(-2px) rotate(-4deg);
  }

  .deck svg {
    width: 100%;
    height: 100%;
    fill: #3a2c24;
    stroke: var(--gold);
    stroke-width: 1.2;
  }

  .count {
    position: absolute;
    right: -0.2rem;
    bottom: -0.1rem;
    min-width: 1.4rem;
    padding: 0 0.3rem;
    border-radius: 0.7rem;
    font-family: var(--font-display);
    font-size: 0.8rem;
    color: #120e10;
    background: var(--gold-bright);
  }

  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
</style>
