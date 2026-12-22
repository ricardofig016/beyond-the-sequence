<script lang="ts">
  import gsap from 'gsap';
  import { nodeStatus } from '../engine/route.ts';
  import type { MapNode, RouteRun } from '../engine/route.ts';
  import { layoutMap } from './mapLayout.ts';
  import type { PlacedNode } from './mapLayout.ts';
  import { symbol } from './theme.ts';
  import { reduceMotion } from './motion.ts';
  import RoomIcon from './RoomIcon.svelte';

  type MapRun = Extract<RouteRun, { phase: 'map' }>;
  let { run, map, onEnter }: { run: MapRun; map: MapNode; onEnter: (nodeId: string) => void } = $props();

  const WIDTH = 560;
  const ROW = 150;
  const PAD = 70;

  const layout = $derived(layoutMap(map));
  const height = $derived(layout.depth * ROW + PAD * 2);
  const point = (p: PlacedNode) => ({ x: PAD + p.x * (WIDTH - PAD * 2), y: height - PAD - p.depth * ROW });

  let root: HTMLElement;
  let marker: HTMLElement;
  let travelling = $state(false);

  function edgeClass(from: MapNode, to: MapNode) {
    const fromStatus = nodeStatus(run, from);
    const toStatus = nodeStatus(run, to);
    if (fromStatus === 'cleared' && (toStatus === 'cleared' || toStatus === 'current')) return 'walked';
    if (fromStatus === 'current' && toStatus === 'available') return 'open';
    return 'closed';
  }

  function travel(target: PlacedNode) {
    if (travelling) return;
    travelling = true;
    const { x, y } = point(target);
    gsap.timeline({ onComplete: () => onEnter(target.node.id) })
      .to(marker, { x: x - point(current).x, y: y - point(current).y, duration: 0.35, ease: 'power2.inOut' }, 0)
      .to(root.querySelector(`[data-id="${target.node.id}"]`), {
        scale: 1.25, duration: 0.12, yoyo: true, repeat: 1, ease: 'power2.out',
      }, 0.28)
      .to(root, { opacity: 0, duration: 0.15 }, 0.42);
  }

  function intro(element: HTMLElement) {
    const timeline = gsap.timeline()
      .from(element.querySelectorAll('.edge'), { opacity: 0, duration: 0.2, stagger: 0.02 })
      .from(element.querySelectorAll('.node'), {
        scale: 0, opacity: 0, duration: 0.25, ease: 'back.out(2)', stagger: 0.03,
      }, 0.05)
      .from(marker, { scale: 0, duration: 0.2, ease: 'back.out(2)' }, '-=0.1');

    const pulse = reduceMotion ? null : gsap.to(element.querySelectorAll('.node.available .ring'), {
      scale: 1.25, opacity: 0, duration: 1.2, ease: 'sine.out', repeat: -1, delay: 0.3,
    });
    const flow = reduceMotion ? null : gsap.to(element.querySelectorAll('.edge.open'), {
      strokeDashoffset: -24, duration: 1.2, ease: 'none', repeat: -1,
    });
    // Scroll so the player's current room is in view, as the map grows upwards.
    element.scrollIntoView({ block: 'end' });
    return () => {
      timeline.kill();
      pulse?.kill();
      flow?.kill();
    };
  }

  const current = $derived(layout.nodes.find(({ node }) => node.id === run.current.id)!);
</script>

<section class="map-screen">
  <p class="legend">Choose your next room</p>
  <div class="parchment engraved">
    <img class="seal" src={symbol(run.pathway.id, 'line')} alt="" />
    <div class="map" bind:this={root} {@attach intro} style:width="{WIDTH}px" style:height="{height}px">
      <svg class="edges" viewBox="0 0 {WIDTH} {height}" aria-hidden="true">
        {#each layout.edges as { from, to } (`${from.node.id}>${to.node.id}`)}
          {@const a = point(from)}
          {@const b = point(to)}
          <line class="edge {edgeClass(from.node, to.node)}" x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        {/each}
      </svg>

      <ol class="nodes" aria-label="Sequence map">
        {#each layout.nodes as placed (placed.node.id)}
          {@const status = nodeStatus(run, placed.node)}
          {@const p = point(placed)}
          <li class="node {status}" data-id={placed.node.id} style:left="{p.x}px" style:top="{p.y}px">
            {#if status === 'available'}
              <span class="ring" aria-hidden="true"></span>
            {/if}
            <button
              disabled={status !== 'available' || travelling}
              onclick={() => travel(placed)}
              aria-current={status === 'current' ? 'location' : undefined}
              aria-label="{placed.node.name} ({status})"
            >
              <RoomIcon node={placed.node} />
            </button>
            <span class="label">{placed.node.name}</span>
          </li>
        {/each}
      </ol>

      <div class="marker" bind:this={marker} style:left="{point(current).x}px" style:top="{point(current).y}px" aria-hidden="true"></div>
    </div>
  </div>
</section>

<style>
  .map-screen {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem 1rem 4rem;
  }

  .legend {
    margin: 0 0 1rem;
    font-family: var(--font-display);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    font-size: 0.85rem;
    color: var(--muted);
  }

  .seal {
    position: absolute;
    width: 84%;
    left: 8%;
    top: 50%;
    translate: 0 -50%;
    filter: invert(1) sepia(1);
    opacity: 0.085;
    pointer-events: none;
  }

  .parchment {
    padding: 1.5rem 2.5rem;
    border-radius: 6px;
    background:
      radial-gradient(ellipse at 50% 40%, rgb(255 236 196 / 0.07), transparent 70%),
      repeating-linear-gradient(0deg, rgb(255 255 255 / 0.012) 0 2px, transparent 2px 5px),
      #1a1517;
    border: 1px solid var(--line);
    box-shadow: inset 0 0 60px rgb(0 0 0 / 0.8), 0 20px 50px rgb(0 0 0 / 0.5);
  }

  .map {
    position: relative;
  }

  .edges {
    position: absolute;
    inset: 0;
    overflow: visible;
  }

  .edge {
    stroke-width: 3;
    stroke-linecap: round;
    stroke-dasharray: 2 10;
  }

  .edge.closed {
    stroke: #4a3f33;
  }

  .edge.walked {
    stroke: var(--gold);
    stroke-dasharray: none;
    opacity: 0.6;
  }

  .edge.open {
    stroke: var(--gold-bright);
  }

  .nodes {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .node {
    position: absolute;
    width: 4rem;
    height: 4rem;
    translate: -50% -50%;
  }

  .node button {
    position: relative;
    width: 100%;
    height: 100%;
    padding: 0.85rem;
    border-radius: 50%;
    border: 2px solid #4a3f33;
    background: radial-gradient(circle at 40% 35%, #2e2529, #120e10);
    color: #aa9274;
    box-shadow: 0 4px 12px rgb(0 0 0 / 0.6);
    transition: transform 0.2s, box-shadow 0.2s, color 0.2s;
  }

  .node.available button {
    cursor: pointer;
    color: var(--gold-bright);
    border-color: var(--gold);
  }

  .node.available button:hover:not(:disabled) {
    transform: scale(1.15);
    box-shadow: 0 0 24px color-mix(in srgb, var(--gold) 60%, transparent);
  }

  .node.cleared button {
    color: var(--gold);
    border-color: color-mix(in srgb, var(--gold) 70%, #120e10);
  }

  .node.current button {
    color: var(--accent);
    border-color: var(--accent);
  }

  .node.unavailable {
    opacity: 0.82;
  }

  .ring {
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    border: 2px solid var(--gold-bright);
    pointer-events: none;
  }

  .label {
    position: absolute;
    top: 100%;
    left: 50%;
    translate: -50% 0;
    margin-top: 0.35rem;
    padding: 0 0.4rem;
    border-radius: 0.6rem;
    background: #1a1517;
    white-space: nowrap;
    font-size: 0.85rem;
    font-style: italic;
    color: var(--muted);
  }

  .node.available .label {
    color: var(--ink);
  }

  .marker {
    position: absolute;
    width: 5.2rem;
    height: 5.2rem;
    translate: -50% -50%;
    border-radius: 50%;
    border: 2px dashed var(--accent);
    box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 45%, transparent);
    pointer-events: none;
  }
</style>
