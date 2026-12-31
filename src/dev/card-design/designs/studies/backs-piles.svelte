<script lang="ts" module>
  export const meta = {
    title: 'Piles and flip',
    kind: 'study' as const,
    uses: ['room' as const, 'card' as const, 'run' as const],
  };
</script>

<script lang="ts">
  import { gsap } from 'gsap';
  import { untrack, type Component } from 'svelte';
  import CardStage from '../../../../ui/CardStage.svelte';
  import type { StudyProps } from '../../model.ts';
  import { realCards } from '../../samples.ts';
  import Front from '../fronts/plain-art-gilded-dark-3.svelte';
  import { present } from '../../pathway.ts';
  import { notched } from '../../../../ui/card/shape.ts';
  import { byPreference } from '../../preferences.ts';

  let { card, challenge, run }: StudyProps = $props();

  // Every back in the lab, in the same order as the Backs tab.
  const backs = Object.entries(import.meta.glob<{ default: Component<any>; meta: { title: string } }>('../backs/*.svelte', { eager: true }))
    .sort(([a], [b]) => byPreference(`backs/${a.slice(a.lastIndexOf('/') + 1, -7)}`, `backs/${b.slice(b.lastIndexOf('/') + 1, -7)}`))
    .map(([, module]) => ({ title: module.meta.title, component: module.default }));
  let chosen = $state(0);
  const Back = $derived(backs[chosen].component);
  // The stack under the Aureole back takes its notches.
  const stack = $derived(backs[chosen].title === 'Aureole back' ? `path('${notched(0)}')` : undefined);

  // Board coordinates. A card is 180×252 and shrinks to 0.6 on a pile.
  const DRAW = { x: 30, y: 150, scale: 0.6, rotation: 0 };
  const hand = (slot: number) => ({ x: 164 + slot * 182, y: 80, scale: 1, rotation: (slot - 1) * 3 });
  const discard = (id: number) => ({ x: 722, y: 150, scale: 0.6, rotation: ((id * 37) % 19) - 9 });
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  interface Dealt { id: number; slot: number; place: 'hand' | 'discard' | 'leaving' }
  let dealt = $state<Dealt[]>([]);
  let left = $state(10);
  let next = 0;
  const elements = new Map<number, HTMLElement>();

  const held = $derived(dealt.filter((entry) => entry.place === 'hand'));
  const discarded = $derived(dealt.filter((entry) => entry.place === 'discard'));
  const face = (id: number) => (id % 3 === 0 ? card : present(realCards[id % realCards.length], run));

  function deal(entry: Dealt) {
    return (element: HTMLElement) => untrack(() => {
      elements.set(entry.id, element);
      const inner = element.firstElementChild!;
      const to = hand(entry.slot);
      element.style.zIndex = String(10 + entry.id);
      if (reduced()) {
        gsap.set(element, to);
        gsap.fromTo(element, { opacity: 0 }, { opacity: 1, duration: 0.2 });
      } else {
        gsap.timeline()
          .set(element, DRAW).set(inner, { rotationY: 180 })
          .to(element, { y: DRAW.y - 18, duration: 0.12, ease: 'power2.out' })
          .to(element, { ...to, duration: 0.55, ease: 'back.out(1.15)' })
          .to(inner, { rotationY: 0, duration: 0.45, ease: 'power2.inOut' }, '<0.04');
      }
      return () => {
        gsap.killTweensOf([element, inner]);
        elements.delete(entry.id);
      };
    });
  }

  function draw() {
    const slot = [0, 1, 2].find((index) => !held.some((entry) => entry.slot === index));
    if (slot === undefined || !left) return;
    left -= 1;
    dealt.push({ id: next++, slot, place: 'hand' });
  }

  function throwAway() {
    const entry = held[0];
    if (!entry) return;
    entry.place = 'discard';
    const element = elements.get(entry.id)!;
    element.style.zIndex = String(100 + discarded.length);
    gsap.to(element, { ...discard(entry.id), opacity: 1, duration: reduced() ? 0 : 0.45, ease: 'power3.inOut', overwrite: true });
    gsap.to(element.firstElementChild, { rotationY: 0, duration: reduced() ? 0 : 0.2, overwrite: true });
  }

  function reshuffle() {
    discarded.forEach((entry, index) => {
      entry.place = 'leaving';
      const element = elements.get(entry.id)!;
      const done = () => {
        dealt = dealt.filter((other) => other.id !== entry.id);
        left += 1;
      };
      if (reduced()) return done();
      const delay = index * 0.08;
      gsap.to(element.firstElementChild, { rotationY: 180, duration: 0.3, delay, ease: 'power1.inOut', overwrite: true });
      gsap.to(element, { ...DRAW, duration: 0.5, delay, ease: 'power2.inOut', overwrite: true, onComplete: done });
    });
  }
</script>

<div class="study-backs">
  <div class="choices" role="group" aria-label="Card back">
    {#each backs as back, index (back.title)}
      <button aria-pressed={chosen === index} onclick={() => (chosen = index)}>{back.title}</button>
    {/each}
  </div>

  <div class="board">
    <button class="pile draw" onclick={draw} disabled={!left || held.length === 3} aria-label="Draw from the draw pile, {left} cards">
      {#each Array(Math.max(left - 1, 0)) as _, i (i)}<i class:notched={stack} style:clip-path={stack} style:translate="{(left - 1 - i) * 1.2}px {(left - 1 - i) * 1.6}px"></i>{/each}
      {#if left}<CardStage scale={0.3}><Back pathway={run} /></CardStage>{/if}
    </button>
    <div class="pile empty" aria-hidden="true"></div>

    {#each dealt as entry (entry.id)}
      <div class="card" {@attach deal(entry)}>
        <div class="flip">
          <div class="side"><CardStage scale={0.5}><Front card={face(entry.id)} {challenge} onchallenge={() => {}} /></CardStage></div>
          <div class="side rear"><CardStage scale={0.5}><Back pathway={run} /></CardStage></div>
        </div>
      </div>
    {/each}

    <span class="count" style:left="30px">Draw {left}</span>
    <span class="count" style:left="722px">Discard {discarded.length}</span>
    <div class="actions">
      <button onclick={draw} disabled={!left || held.length === 3}>Draw</button>
      <button onclick={throwAway} disabled={!held.length}>Discard</button>
      <button onclick={reshuffle} disabled={!discarded.length}>Reshuffle</button>
    </div>
  </div>

  <div class="sizes">
    {#each backs as back (back.title)}
      {@const Small = back.component}
      <figure>
        <div class="pair"><CardStage scale={0.5}><Small pathway={run} /></CardStage><CardStage scale={0.25}><Small pathway={run} /></CardStage></div>
        <figcaption>{back.title}</figcaption>
      </figure>
    {/each}
  </div>
</div>

<style>
  .study-backs { display: grid; justify-items: center; gap: 24px; overflow-x: auto; }
  .choices, .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
  .choices button, .actions button { min-width: 96px; padding: 7px 14px; font: inherit; color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: 3px; }
  .choices [aria-pressed='true'] { background: var(--gold); border-color: var(--gold); color: var(--bg); }
  .actions button:disabled { opacity: .4; }
  .board { position: relative; flex: none; width: 860px; height: 420px; border-radius: 180px / 90px; background: radial-gradient(ellipse, #2b2230, #100d13 72%); perspective: 1400px; }
  .pile { position: absolute; left: 30px; top: 150px; width: 108px; height: 151px; padding: 0; border: 0; border-radius: 6px; background: none; }
  .draw:disabled { opacity: 1; }
  /* Laid out at the card's own size so the outline fits, then scaled to the pile. */
  .draw i.notched { width: 360px; height: 504px; right: auto; bottom: auto; scale: .3; transform-origin: 0 0; box-shadow: inset 0 0 0 4px #a58750; }
  .draw i { position: absolute; inset: 0; border-radius: 6px; background: #241b17; box-shadow: inset 0 0 0 1px #a58750; }
  .draw :global(.card-box) { position: absolute; inset: 0; transition: translate .14s; }
  .draw:not(:disabled):hover :global(.card-box) { translate: 0 -5px; }
  .empty { left: 722px; border: 1px dashed #a5875077; }
  .card { position: absolute; left: 0; top: 0; width: 180px; height: 252px; transform-origin: 0 0; filter: drop-shadow(0 6px 8px #0009); pointer-events: none; }
  .flip { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; }
  .side { position: absolute; inset: 0; backface-visibility: hidden; }
  .rear { transform: rotateY(180deg); }
  .count { position: absolute; top: 322px; width: 108px; text-align: center; color: var(--muted); }
  .actions { position: absolute; left: 0; right: 0; bottom: 20px; }
  .sizes { display: flex; flex-wrap: wrap; justify-content: center; gap: 28px 40px; }
  figure { margin: 0; display: grid; justify-items: center; gap: 10px; }
  figcaption { font-size: .85rem; color: var(--muted); }
  .pair { display: flex; align-items: flex-end; gap: 14px; }
  @media (prefers-reduced-motion: reduce) { .draw :global(.card-box) { transition: none; } }
</style>
