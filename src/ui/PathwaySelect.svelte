<script lang="ts">
  import gsap from 'gsap';
  import { Flip } from 'gsap/Flip';
  import { tick } from 'svelte';
  import { fly } from 'svelte/transition';
  import { isPlayable, pathways, plannedPathways } from '../engine/pathways.ts';
  import type { Archetype, Pathway, PlannedPathway } from '../engine/pathways.ts';
  import { reduceMotion } from './motion.ts';
  import PathwayDetails from './PathwayDetails.svelte';
  import { pathwayColors, symbol } from './theme.ts';

  gsap.registerPlugin(Flip);

  let { onChoose }: { onChoose: (id: Pathway['id'], convergence: number) => void } = $props();

  // Pairing archetypes this way gives rows of 6, 8 and 8.
  const rows: Archetype[][] = [['Combat'], ['Adaptation', 'Mysticism'], ['Control', 'Empowerment']];
  const roster = [...pathways, ...plannedPathways];

  let selected = $state.raw<Pathway | PlannedPathway | null>(null);
  let convergence = $state(0);
  let root: HTMLElement;
  let entrance: gsap.core.Timeline;
  let leaving = false;

  function intro(element: HTMLElement) {
    entrance = gsap.timeline()
      .from(element.querySelector('.title'), { opacity: 0, y: -30, duration: 0.5, ease: 'power3.out' })
      .from(element.querySelectorAll('.group-name'), { opacity: 0, duration: 0.3 }, 0.15)
      .from(element.querySelectorAll('.slot'), {
        opacity: 0, y: 40, duration: 0.35, ease: 'power3.out', stagger: { amount: 0.25 }, clearProps: 'opacity,transform',
      }, 0.15);
    return () => entrance.kill();
  }

  async function select(next: Pathway | PlannedPathway | null) {
    if (leaving || next === selected) return;
    if (next && selected) {
      selected = next;
      return;
    }

    entrance.progress(1);
    const moving = root.querySelectorAll<HTMLElement>('.title, .group-name, .slot');
    const before = Flip.getState(moving);
    Flip.killFlipsOf(moving);
    gsap.set(moving, { clearProps: 'transform' });
    const previous = selected;
    selected = next;
    await tick();
    Flip.from(before, { duration: 0.3, ease: 'power3.out', scale: true, clearProps: 'transform' });
    if (previous) root.querySelector<HTMLElement>(`[data-pathway="${previous.id}"]`)?.focus({ preventScroll: true });
  }

  function begin() {
    if (leaving || !selected || !isPlayable(selected)) return;
    leaving = true;
    const { id } = selected;
    gsap.timeline({ onComplete: () => onChoose(id, convergence) })
      .to(root.querySelector('.begin img'), { y: -14, rotation: 24, scale: 1.12, duration: 0.25, ease: 'back.out(1.6)' })
      .to(root, { opacity: 0, duration: 0.25, ease: 'power2.in' }, 0.2);
  }

  function keydown(event: KeyboardEvent) {
    if (event.key === 'Escape') select(null);
  }
</script>

<svelte:window onkeydown={keydown} />

<main class="select" class:open={selected} bind:this={root} {@attach intro}>
  <div class="board">
    <h1 class="title">Beyond the Sequence</h1>
    {#each rows as row (row[0])}
      <div class="row">
        {#each row as archetype (archetype)}
          <section class="group" aria-labelledby="group-{archetype}">
            <h2 class="group-name" id="group-{archetype}">{archetype}</h2>
            <ul>
              {#each roster.filter((pathway) => pathway.archetype === archetype) as pathway (pathway.id)}
                <li class="slot">
                  <button
                    class="pathway"
                    data-pathway={pathway.id}
                    style:--accent={pathwayColors[pathway.id]}
                    aria-pressed={selected === pathway}
                    onclick={() => select(pathway)}
                  >
                    <span class="face engraved">
                      <img src={symbol(pathway.id, 'color')} alt="" draggable="false" />
                      <span class="name">{pathway.name}</span>
                      <span class="potion">{pathway.sequences[9]}</span>
                      {#if !isPlayable(pathway)}<span class="planned">Not implemented</span>{/if}
                    </span>
                  </button>
                </li>
              {/each}
            </ul>
          </section>
        {/each}
      </div>
    {/each}
  </div>

  {#if selected}
    <aside
      class="details"
      style:--accent={pathwayColors[selected.id]}
      aria-labelledby="pathway-name"
      transition:fly={{ x: 90, duration: reduceMotion ? 0 : 220 }}
    >
      {#key selected.id}
        <PathwayDetails pathway={selected} bind:convergence onBegin={begin} onBack={() => select(null)} />
      {/key}
    </aside>
  {/if}
</main>

<style>
  .select {
    --details: clamp(33rem, 42vw, 46rem);
    --room: 100vw;
    --slot: clamp(4.4rem, min((var(--room) - 7rem) / 8.6, (100vh - 17.5rem) / 4.4), 11rem);
    min-height: 100vh;
    overflow: clip;
  }

  .select.open {
    --room: calc(100vw - var(--details) + 2.5rem);
  }

  .board {
    width: 100%;
    min-height: 100vh;
    padding: 1.25rem 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.1rem;
  }

  .open .board {
    width: calc(100vw - var(--details));
    padding-right: 0;
  }

  .title {
    margin-bottom: 0.4rem;
    font-size: clamp(1.7rem, var(--room) * 0.042, 3.6rem);
    line-height: 1.2;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    text-align: center;
    color: var(--gold-bright);
    text-shadow: 0 0 30px rgb(201 164 92 / 0.35), 0 4px 0 #000;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1.1rem calc(var(--slot) * 0.24);
  }

  .group-name {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin-bottom: 0.5rem;
    font-size: 0.72rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--muted);
    text-shadow: 0 1px 4px #000;
  }

  .group-name::before,
  .group-name::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold));
    opacity: 0.45;
  }

  .group-name::after {
    transform: scaleX(-1);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: calc(var(--slot) * 0.06);
  }

  .slot {
    width: var(--slot);
    container-type: inline-size;
  }

  .pathway {
    display: block;
    width: 100%;
    aspect-ratio: 15 / 22;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }

  .pathway:active {
    scale: 1;
  }

  .pathway:focus-visible {
    outline: none;
  }

  .face {
    width: 100%;
    height: 100%;
    padding: 8cqw 7cqw;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    border: 1px solid color-mix(in srgb, var(--accent) 50%, #000);
    border-radius: 4cqw;
    background:
      radial-gradient(ellipse at 50% 38%, color-mix(in srgb, var(--accent) 24%, transparent), transparent 68%),
      linear-gradient(rgb(17 19 16 / 0.4), rgb(7 8 7 / 0.88)),
      url('../art/backdrop/sky.webp') 85% 20% / 50rem;
    box-shadow: 0 8px 20px rgb(0 0 0 / 0.55);
    transition: transform 90ms ease-out, box-shadow 90ms ease-out, border-color 90ms ease-out;
  }

  .face.engraved::after {
    inset: 2cqw;
    border-width: 21cqw;
    opacity: 1;
    filter: brightness(1.2);
  }

  img {
    width: 74cqw;
    height: 74cqw;
    transition: filter 90ms ease-out;
  }

  .name {
    min-height: 2.2em;
    display: grid;
    place-items: center;
    font-family: var(--font-display);
    font-size: 11.5cqw;
    line-height: 1.1;
    text-align: center;
    color: var(--ink);
  }

  .potion {
    margin-top: 2cqw;
    font-size: 10.5cqw;
    font-style: italic;
    line-height: 1.2;
    white-space: nowrap;
    color: var(--muted);
  }

  .open .potion {
    display: none;
  }

  .open .name {
    font-size: 13cqw;
  }

  .planned {
    position: absolute;
    z-index: 1;
    bottom: 0;
    left: 50%;
    padding: 0.5cqw 5cqw;
    translate: -50% 50%;
    border: 1px solid color-mix(in srgb, var(--gold) 60%, #000);
    border-radius: 1.5cqw;
    background: #12110f;
    font-size: max(9.5cqw, 0.6rem);
    line-height: 1.25;
    white-space: nowrap;
    color: var(--ink);
  }

  .pathway:is(:hover, :focus-visible) .face,
  .pathway[aria-pressed='true'] .face {
    border-color: var(--accent);
    box-shadow: 0 0 0.9rem color-mix(in srgb, var(--accent) 35%, transparent), 0 10px 22px rgb(0 0 0 / 0.6);
  }

  .pathway[aria-pressed='true'] .face {
    outline: 2px solid color-mix(in srgb, var(--accent) 75%, white);
    outline-offset: 2px;
  }

  .pathway:focus-visible .face {
    outline: 2px solid var(--gold-bright);
    outline-offset: 2px;
  }

  .pathway:is(:hover, :focus-visible) img {
    filter: brightness(1.15);
  }

  @media (prefers-reduced-motion: no-preference) {
    .pathway:is(:hover, :focus-visible) .face { transform: translateY(-3px); }
    .pathway:active .face { transform: translateY(0); }
  }

  .details {
    position: fixed;
    inset: 0 0 0 auto;
    width: var(--details);
    overflow: hidden auto;
    background:
      radial-gradient(ellipse at 45% 20%, color-mix(in srgb, var(--accent) 13%, transparent), transparent 60%),
      linear-gradient(90deg, transparent, rgb(8 10 9 / 0.82) 14%, rgb(6 7 6 / 0.94));
  }

  @media (max-width: 900px) {
    .select.open {
      --room: 100vw;
    }

    .open .board {
      width: 100%;
      min-height: 0;
      padding-right: 1.5rem;
    }

    .details {
      position: static;
      width: 100%;
      background: rgb(6 7 6 / 0.88);
    }
  }
</style>
