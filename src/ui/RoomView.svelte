<script lang="ts">
  import gsap from 'gsap';
  import { REST_HEALING } from '../engine/route.ts';
  import type { RouteRun } from '../engine/route.ts';
  import RoomIcon from './RoomIcon.svelte';

  type RoomRun = Extract<RouteRun, { phase: 'room' }>;
  let { run, onResolve }: { run: RoomRun; onResolve: (nodeId: string, action: 'rest' | 'clear') => void } = $props();

  const active = $derived(run.active);
  let root: HTMLElement;
  let resolving = false;

  function intro(element: HTMLElement) {
    const timeline = gsap.timeline()
      .from(element, { opacity: 0, duration: 0.2 })
      .from(element.querySelector('.emblem'), { scale: 0.4, opacity: 0, rotation: -30, duration: 0.35, ease: 'back.out(1.6)' }, 0.05)
      .from(element.querySelectorAll('.reveal'), { opacity: 0, y: 20, duration: 0.25, stagger: 0.05, ease: 'power2.out' }, 0.15);
    return () => timeline.kill();
  }

  function resolve(action: 'rest' | 'clear') {
    if (resolving) return;
    resolving = true;
    const nodeId = active.id;
    gsap.timeline({ onComplete: () => onResolve(nodeId, action) })
      .to(root.querySelector('.emblem'), {
        scale: 1.25, duration: 0.15, ease: 'power2.out',
        filter: action === 'rest' ? 'drop-shadow(0 0 30px #7fd68a)' : 'drop-shadow(0 0 30px #f0cf86)',
      })
      .to(root, { opacity: 0, y: -20, duration: 0.2, ease: 'power2.in' }, 0.12);
  }
</script>

<section class="room" bind:this={root} {@attach intro}>
  <div class="emblem" class:haven={active.room.kind === 'safe-haven'}>
    <RoomIcon node={active} />
  </div>
  <h2 class="reveal">{active.name}</h2>

  {#if active.room.kind === 'safe-haven'}
    <p class="reveal flavour">Lamplight and a locked door. For a moment, nothing is watching.</p>
    <div class="reveal choices">
      <button class="btn" onclick={() => resolve('rest')}>
        Rest
        <small>Restore up to {REST_HEALING} Health</small>
      </button>
    </div>
  {:else}
    <p class="reveal flavour">No challenge rules yet. This room is a placeholder.</p>
    {#if active.room.healthCost}
      <p class="reveal cost">Clearing this room costs <strong>{active.room.healthCost} Health</strong>.</p>
    {/if}
    <div class="reveal choices">
      <button class="btn" onclick={() => resolve('clear')}>Clear room</button>
    </div>
  {/if}
</section>

<style>
  .room {
    max-width: 36rem;
    margin: 0 auto;
    padding: 5rem 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .emblem {
    width: 8rem;
    height: 8rem;
    padding: 1.8rem;
    border-radius: 50%;
    border: 2px solid var(--gold);
    color: var(--gold-bright);
    background: radial-gradient(circle at 40% 35%, #33282e, #110d10);
    box-shadow: 0 0 40px rgb(201 164 92 / 0.25), inset 0 0 20px rgb(0 0 0 / 0.8);
  }

  .emblem.haven {
    color: #f3b25b;
    border-color: #f3b25b;
  }

  h2 {
    margin-top: 1.5rem;
    font-size: 2rem;
    letter-spacing: 0.1em;
    color: var(--gold-bright);
  }

  .flavour {
    font-style: italic;
    color: var(--muted);
    font-size: 1.15rem;
  }

  .cost strong {
    color: var(--health);
  }

  .choices {
    margin-top: 1.5rem;
  }

  .choices .btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
  }

  small {
    font-family: var(--font-body);
    text-transform: none;
    letter-spacing: 0;
    font-size: 0.85rem;
    color: var(--muted);
  }
</style>
