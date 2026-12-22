<script lang="ts">
  import gsap from 'gsap';
  import { pathways } from '../engine/route.ts';
  import type { Pathway } from '../engine/route.ts';
  import { pathwayColors, symbol } from './theme.ts';

  let { onChoose }: { onChoose: (id: Pathway['id']) => void } = $props();
  let root: HTMLElement;
  let choosing = false;

  function intro(element: HTMLElement) {
    const timeline = gsap.timeline()
      .from(element.querySelector('.title'), { opacity: 0, y: -30, scale: 0.97, duration: 0.6, ease: 'power3.out' })
      .from(element.querySelectorAll('.face'), {
        opacity: 0, y: 60, rotationX: -25, duration: 0.4, ease: 'power3.out', stagger: 0.06, clearProps: 'transform',
      }, '-=0.25');
    return () => timeline.kill();
  }

  function choose(event: MouseEvent, id: Pathway['id']) {
    if (choosing) return;
    choosing = true;
    const chosen = (event.currentTarget as HTMLElement).querySelector('.face')!;
    const others = [...root.querySelectorAll('.face')].filter((element) => element !== chosen);
    gsap.timeline({ onComplete: () => onChoose(id) })
      .to(others, { opacity: 0, y: 40, duration: 0.18, ease: 'power2.in' })
      .to(chosen, { scale: 1.08, duration: 0.18, ease: 'power2.out' }, 0)
      .to(root, { opacity: 0, duration: 0.2 }, 0.18);
  }
</script>

<section class="select" bind:this={root} {@attach intro}>
  <h1 class="title">Beyond the Sequence</h1>

  <ul class="pathways">
    {#each pathways as pathway (pathway.id)}
      <li>
        <button class="pathway" style:--accent={pathwayColors[pathway.id]} onclick={(event) => choose(event, pathway.id)}>
          <span class="lift">
            <span class="face engraved">
              <span class="archetype">{pathway.archetype}</span>
              <img src={symbol(pathway.id, 'color')} alt="" draggable="false" />
              <span class="name">{pathway.name}</span>
              <span class="potion">Sequence 9: {pathway.sequences[9]}</span>
            </span>
          </span>
        </button>
      </li>
    {/each}
  </ul>
</section>

<style>
  .select {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
    perspective: 1000px;
  }

  .title {
    margin-bottom: 3rem;
    font-size: clamp(2.2rem, 6vw, 4.2rem);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    text-align: center;
    color: var(--gold-bright);
    text-shadow: 0 0 30px rgb(201 164 92 / 0.35), 0 4px 0 #000;
  }

  .pathways {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2rem;
  }

  .pathway {
    display: block;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
  }

  .face {
    width: 15rem;
    height: 22rem;
    padding: 1.5rem 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;
    cursor: pointer;
    border: 1px solid color-mix(in srgb, var(--accent) 50%, #000);
    border-radius: 0.6rem;
    background:
      radial-gradient(ellipse at 50% 35%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 65%),
      linear-gradient(#1f1922, #0f0c11);
    box-shadow: inset 0 0 0 4px #0b090c, inset 0 0 0 5px color-mix(in srgb, var(--accent) 35%, transparent),
      0 14px 34px rgb(0 0 0 / 0.6);
    transition: box-shadow 0.2s ease;
  }

  .pathway:is(:hover, :focus-visible) .face {
    box-shadow: inset 0 0 0 4px #0b090c, inset 0 0 0 5px var(--accent),
      0 0 40px color-mix(in srgb, var(--accent) 35%, transparent), 0 20px 40px rgb(0 0 0 / 0.6);
  }

  .archetype {
    font-family: var(--font-display);
    font-size: 0.7rem;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--ink);
  }

  img {
    width: 10.5rem;
    height: 10.5rem;
    margin-block: 0.25rem;
  }

  .name {
    font-family: var(--font-display);
    font-size: 1.35rem;
    color: var(--ink);
    letter-spacing: 0.05em;
  }

  .potion {
    font-style: italic;
    color: var(--ink);
  }
</style>
