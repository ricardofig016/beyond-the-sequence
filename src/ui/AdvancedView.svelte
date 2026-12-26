<script lang="ts">
  import gsap from 'gsap';
  import type { RouteRun } from '../engine/route.ts';
  import { itemCatalog } from './itemCatalog.ts';

  type AdvancedRun = Extract<RouteRun, { phase: 'advanced' }>;
  let { run, onRestart }: { run: AdvancedRun; onRestart: () => void } = $props();

  function intro(element: HTMLElement) {
    const timeline = gsap.timeline()
      .from(element.querySelector('.old'), { opacity: 0, duration: 0.3 })
      .to(element.querySelector('.old'), { opacity: 0, scale: 0.6, duration: 0.3, ease: 'power2.in' }, '+=0.25')
      .from(element.querySelector('.new'), { opacity: 0, scale: 1.8, duration: 0.5, ease: 'power3.out' }, '-=0.1')
      .from(element.querySelector('.potion'), { opacity: 0, y: 30, rotation: -12, duration: 0.4, ease: 'back.out(1.5)' }, '-=0.3')
      .from(element.querySelectorAll('.reveal'), { opacity: 0, y: 20, duration: 0.3, stagger: 0.07 }, '-=0.2');
    return () => timeline.kill();
  }
</script>

<section class="advanced" {@attach intro}>
  <div class="numerals" aria-hidden="true">
    <span class="old">IX</span>
    <span class="new">VIII</span>
  </div>
  <img class="potion" src={itemCatalog.potion(run.pathway.id, run.sequence)?.image} alt="" draggable="false" />
  <h2 class="reveal">Sequence 8: {run.pathway.sequences[8]}</h2>
  <p class="reveal note">The prototype ends here.</p>
  <button class="reveal btn" onclick={onRestart}>Begin a new run</button>
</section>

<style>
  .advanced {
    min-height: calc(100vh - 5rem);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2rem 1rem;
  }

  .numerals {
    display: grid;
    font-family: var(--font-display);
    font-size: 7rem;
    line-height: 1;
    color: var(--accent);
    text-shadow: 0 0 40px var(--accent);
  }

  .numerals span {
    grid-area: 1 / 1;
  }

  .potion {
    width: 13rem;
    margin-top: 1rem;
    filter: drop-shadow(0 0 28px color-mix(in srgb, var(--accent) 45%, transparent));
  }

  h2 {
    margin-top: 1.5rem;
    font-size: 2rem;
    letter-spacing: 0.1em;
    color: var(--gold-bright);
  }

  .note {
    color: var(--muted);
  }
</style>
