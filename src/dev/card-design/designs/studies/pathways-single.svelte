<script lang="ts" module>
  export const meta = {
    title: 'Foreign pathway',
    kind: 'study' as const,
    uses: ['run' as const],
  };
</script>

<script lang="ts">
  import CardStage from '../../../../ui/CardStage.svelte';
  import type { CardModel, StudyProps } from '../../model.ts';
  import { present } from '../../pathway.ts';
  import Warning, { type Effect } from '../../parts/pathways-Card.svelte';
  import { pathwayRef } from '../../samples.ts';
  import Front from '../fronts/plain-art-gilded-dark-3.svelte';

  let { run }: StudyProps = $props();

  const effects: { id: Effect; label: string }[] = [
    { id: 'fogbrand', label: 'Fogbrand' },
    { id: 'fog', label: 'Fog' },
    { id: 'brand', label: 'Brand' },
  ];
  let effect = $state<Effect>('fogbrand');

  const base = { art: null, upgraded: false, foreign: false, affordable: true };
  const card = (id: string, name: string, cost: number, ids: string[], challenges: CardModel['challenges']): CardModel =>
    ({ ...base, id, name, cost, baseCost: cost, pathways: ids.map((p) => pathwayRef(p, 9)), challenges });
  const combat = (text: string) => ({ combat: { text, methods: [] } });

  const hand = $derived.by(() => {
    const [a, b, c] = ['abyss', 'red-priest', 'visionary', 'death', 'sun'].filter((id) => id !== run.id);
    return [
      card('punch', 'Punch', 1, [], combat('Deal 6 damage.')),
      card('revolver', 'Flame Raven', 2, [a], combat('Deal 14 damage.')),
      card('caution', 'Ritual Ward', 1, [run.id], combat('Gain 6 block.')),
      card('insight', 'Mind Reading', 2, [c], combat('Draw 2 cards.')),
      card('caution', 'Danger Sense', 0, [b, run.id], combat('Gain 4 block.')),
      card('punch', 'Guard', 1, [], combat('Gain 5 block.')),
      card('revolver', 'Hunting Mark', 1, [b, c], combat('Deal 8 damage.')),
    ].map((entry) => present(entry, run));
  });

  const scale = .56;
  const step = 134;
  const width = step * 6 + 360 * scale + 120;
  let room = $state(width);
  const zoom = $derived(Math.min(1, room / width));

  let hovered = $state<number | null>(null);
  let focused = $state<number | null>(null);
  let drag = $state<{ index: number; pointer: number; x: number; y: number; dx: number; dy: number } | null>(null);
  const active = $derived(drag?.index ?? hovered ?? focused);

  function grab(event: PointerEvent, index: number) {
    if (drag || event.button !== 0) return;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    drag = { index, pointer: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, dy: 0 };
  }
  function move(event: PointerEvent) {
    if (drag?.pointer !== event.pointerId) return;
    drag.dx = (event.clientX - drag.x) / zoom;
    drag.dy = (event.clientY - drag.y) / zoom;
  }
  function release(event: PointerEvent) {
    if (drag?.pointer !== event.pointerId) return;
    drag = null;
    hovered = null;
  }

  function place(index: number) {
    const turn = (index - 3) * 4.5;
    const drop = (index - 3) ** 2 * 6;
    if (drag?.index === index) return `translate(${drag.dx}px, ${drop - 60 + drag.dy}px) scale(1.08)`;
    if (active === index) return `translate(0, -60px) scale(1.12)`;
    return `translate(0, ${drop}px) rotate(${turn}deg)`;
  }
</script>

<svelte:window onkeydown={(event) => { if (event.key === 'Escape') drag = null; }} />

<div class="study-root" bind:clientWidth={room}>
  <div class="switch" role="group" aria-label="Effect">
    {#each effects as entry (entry.id)}
      <button aria-pressed={effect === entry.id} onclick={() => (effect = entry.id)}>{entry.label}</button>
    {/each}
  </div>

  <div class="table" style:height="{520 * zoom}px">
    <div class="hand" style:width="{width}px" style:transform="translateX(-50%) scale({zoom})">
      {#each hand as c, i (i)}
        {@const x = 60 + i * step}
        <div class="slot" style:left="{x}px" style:z-index={active === i ? 20 : i} class:held={drag?.index === i}
          style:transform={place(i)}>
          <CardStage {scale}>
            <Warning outside={c.foreign ? c.pathways[0] : undefined} {effect} on={active === i}>
              <Front card={{ ...c, foreign: false }} challenge="combat" onchallenge={() => {}} />
            </Warning>
          </CardStage>
        </div>
        <!-- Hit areas stay put while the card art lifts and tilts. -->
        <button class="hit" aria-label="{c.name}, {c.pathways[0]?.name ?? 'Generic'}{c.foreign ? ', outside your pathway' : ''}"
          style:left="{x}px" style:z-index={30 + i} style:transform="translateY({(i - 3) ** 2 * 6}px) rotate({(i - 3) * 4.5}deg)"
          class:raised={active === i}
          onpointerenter={() => (hovered = i)} onpointerleave={() => { if (hovered === i) hovered = null; }}
          onfocus={(event) => { if (event.currentTarget.matches(':focus-visible')) focused = i; }} onblur={() => (focused = null)}
          onpointerdown={(event) => grab(event, i)} onpointermove={move} onpointerup={release}
          onpointercancel={release} onlostpointercapture={release}></button>
      {/each}
    </div>
  </div>
</div>

<style>
  .study-root { width: 100%; min-width: 0; }
  .switch { display: flex; justify-content: center; gap: .5rem; }
  .switch button { font: inherit; padding: .4rem 1.1rem; color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: 3px; transition: transform .08s; }
  .switch button:active { transform: scale(.96); }
  .switch button[aria-pressed='true'] { background: var(--gold); border-color: var(--gold); color: var(--bg); }
  .table { position: relative; margin-top: 2.5rem; overflow-x: clip; }
  .hand { position: absolute; left: 50%; top: 0; height: 520px; transform-origin: 50% 0; }
  .slot, .hit { position: absolute; top: 130px; width: 201.6px; height: 282.24px; transform-origin: 50% 100%; }
  .slot { pointer-events: none; transition: transform .22s cubic-bezier(.25, 1.25, .5, 1); }
  .slot.held { transition: none; }
  .hit { padding: 0; border: 0; border-radius: 12px; background: none; touch-action: none; user-select: none; }
  .hit.raised::before { content: ''; position: absolute; left: 0; right: 0; bottom: 100%; height: 75px; }
  .hit:focus-visible { outline: 2px solid var(--gold); }
  @media (prefers-reduced-motion: reduce) {
    .slot { transition: none; }
  }
</style>
