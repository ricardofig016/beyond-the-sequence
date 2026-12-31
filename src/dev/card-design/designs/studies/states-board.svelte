<script lang="ts" module>
  export const meta = {
    title: 'Card states',
    kind: 'study' as const,
    uses: ['room' as const, 'card' as const, 'run' as const],
  };
</script>

<script lang="ts">
  import CardStage from '../../../../ui/CardStage.svelte';
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import type { CardModel, ChallengeType, StudyProps } from '../../model.ts';
  import { pathwayRef, stressCards } from '../../samples.ts';
  import Warning from '../../parts/pathways-Card.svelte';
  import { methodTerms, terms, tokens } from '../../parts/states/states-terms.ts';
  import Front from '../fronts/plain-art-gilded-dark-3.svelte';

  let { card, challenge, run }: StudyProps = $props();

  // A bonus changes the first number of each effect and marks which way it went.
  function weighed(model: CardModel, bonus = 0): CardModel {
    const challenges = Object.fromEntries(Object.entries(model.challenges).map(([type, effect]) =>
      [type, { ...effect, text: tokens(effect.text, bonus).map((part) => (part.change ? (part.change === 'up' ? '▲' : '▼') : '') + part.text).join('') }]));
    return { ...model, challenges };
  }
  // A foreign card warns only while pointed at or focused.
  let warned = $state(false);

  const generic = stressCards[0].card;
  const base: CardModel = { ...generic, pathways: [pathwayRef('twilight-giant', 9)] };

  const states: { title: string; card: CardModel; room?: ChallengeType; level?: number; mastered?: boolean; bonus?: number; lifted?: boolean }[] = [
    { title: 'Resting', card: base },
    { title: 'Upgraded twice', card: base, level: 2, bonus: 4 },
    { title: 'Golden border: mastered', card: base, level: 3, mastered: true, bonus: 6 },
    { title: 'Foreign', card: { ...base, foreign: true, pathways: [pathwayRef('red-priest', 7)] } },
    { title: 'Unaffordable', card: { ...base, affordable: false } },
    { title: 'No effect in this room', card: base, room: 'investigation' },
    { title: 'Cheaper', card: { ...base, cost: 0 } },
    { title: 'Dearer and weakened', card: { ...base, cost: 2 }, bonus: -2 },
    { title: 'Selected', card: base, lifted: true },
  ];

  // Drag demo: the result depends on the target, following the social and investigation docs.
  const demo: CardModel = { ...generic, id: 'insight', name: 'Probe', challenges: { social: { text: 'Decrease disposition by 1.', methods: [] }, investigation: { text: '', methods: ['divination', 'interrogation'] } } };
  let drag = $state<{ x: number; y: number } | null>(null);
  let over = $state<'opponent' | 'node' | null>(null);
  let peek = $state<ChallengeType>('social');
  let start = { x: 0, y: 0 };

  function down(event: PointerEvent) {
    if (event.button !== 0 || (event.target as Element).closest('button')) return;
    (event.currentTarget as Element).setPointerCapture(event.pointerId);
    start = { x: event.clientX, y: event.clientY };
    drag = { x: 0, y: 0 };
  }
  function move(event: PointerEvent) {
    if (!drag) return;
    drag = { x: event.clientX - start.x, y: event.clientY - start.y };
    const target = document.elementsFromPoint(event.clientX, event.clientY)
      .find((element): element is HTMLElement => element instanceof HTMLElement && !!element.dataset.target);
    over = (target?.dataset.target as typeof over) ?? null;
  }
  function release() { drag = null; over = null; }
  const demoRoom = $derived<ChallengeType>(over === 'node' ? 'investigation' : over === 'opponent' ? 'social' : peek);

  // Inspect view
  let picked = $derived(challenge);
  const found = $derived(terms.filter((term) => Object.values(card.challenges).some((effect) => term.match.test(effect.text))));
  const methods = $derived(methodTerms.filter((term) => card.challenges.investigation?.methods.includes(term.method)));
</script>

<div class="board">
  <h2>States</h2>
  <div class="states">
    {#each states as state (state.title)}
      {@const model = { ...weighed(state.card, state.bonus), run, upgraded: !!state.mastered }}
      <figure>
        <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_static_element_interactions -->
        <div class:lifted={state.lifted} tabindex={model.foreign ? 0 : undefined}
          onpointerenter={() => model.foreign && (warned = true)} onpointerleave={() => model.foreign && (warned = false)}
          onfocus={() => (warned = true)} onblur={() => (warned = false)}>
          <CardStage scale={0.5}>
            <Warning outside={model.foreign ? model.pathways[0] : undefined} effect="fogbrand" on={warned}>
              <Front card={model} challenge={state.room ?? 'combat'} onchallenge={() => {}} />
            </Warning>
            {#if state.level}<span class="level" title="Upgraded {state.level} times">+{state.level}</span>{/if}
          </CardStage>
        </div>
        <figcaption>{state.title}</figcaption>
      </figure>
    {/each}
  </div>

  <h2>Dragged</h2>
  <div class="demo">
    <div class="drag" class:matched={over === 'node'} class:dragging={drag} role="group" aria-label="Draggable card" style:translate={drag ? `${drag.x}px ${drag.y}px` : '0 0'}
      onpointerdown={down} onpointermove={move} onpointerup={release} onpointercancel={release} onlostpointercapture={release}>
      <CardStage scale={0.5}><Front card={{ ...weighed(demo, over === 'opponent' ? 1 : 0), run }} challenge={demoRoom} onchallenge={(next) => (peek = next)} /></CardStage>
    </div>
    <div class="target social" class:hot={over === 'opponent'} data-target="opponent">Receptive opponent</div>
    <div class="target node" class:hot={over === 'node'} data-target="node">Divination node</div>
  </div>

  <h2>Inspect</h2>
  <div class="inspect">
    <CardStage scale={0.95}><Front {card} challenge={picked} onchallenge={(next) => (picked = next)} /></CardStage>
    <div class="notes">
      {#each challengeTypes as type (type)}
        {#if card.challenges[type]}
          {@const Icon = challengeInfo[type].icon}
          <button style:--tint={challengeInfo[type].tint} aria-pressed={picked === type} onclick={() => (picked = type)}><Icon size={18} />{challengeInfo[type].label}</button>
        {/if}
      {/each}
      <dl>
        {#each card.pathways as pathway (pathway.id)}<dt>{pathway.name} {pathway.sequence}</dt><dd>{pathway.sequenceName}</dd>{/each}
        {#each methods as term (term.method)}<dt>{term.word}</dt><dd>{term.explain}</dd>{/each}
        {#each found as term (term.word)}<dt>{term.word}{term.source === 'idea' ? ' (idea)' : ''}</dt><dd>{term.explain}</dd>{/each}
      </dl>
    </div>
  </div>
</div>

<style>
  .board { display: grid; gap: .75rem; max-width: 60rem; margin: 0 auto; }
  h2 { margin: 1.5rem 0 0; font-size: 1.4rem; }
  .states { display: grid; grid-template-columns: repeat(auto-fit, 13rem); justify-content: center; gap: 2rem 3rem; max-width: 46rem; margin: 0 auto; }
  figure { margin: 0; width: 13rem; display: grid; justify-items: center; align-content: start; gap: 1rem; }
  figcaption { font-size: .95rem; text-align: center; }
  .lifted { translate: 0 -10px; filter: drop-shadow(0 0 3px #fff) drop-shadow(0 0 10px #9fd4ff); }
  /* The method shared with the node under the card. */
  .matched :global([aria-label^='Divination']) { border-radius: 50%; box-shadow: 0 0 0 4px #2f86c4, 0 0 18px 8px #8fd0ff; }
  .level { position: absolute; left: 14px; bottom: 16px; display: grid; place-items: center; width: 52px; height: 52px; border: 3px solid #1d120c; border-radius: 50%; background: #9fd28c; color: #241608; font: 800 24px var(--font-display); }
  .demo { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 3rem; min-height: 19rem; }
  .drag { position: relative; z-index: 2; cursor: url('../../../../art/cursors/brass-hand.svg') 11 3, grab; touch-action: none; user-select: none; transition: translate .22s cubic-bezier(.2, .9, .3, 1.2), scale .15s, rotate .15s; }
  .drag.dragging { scale: .85; rotate: 3deg; transition: scale .15s, rotate .15s; filter: drop-shadow(0 18px 14px rgb(0 0 0 / .7)); }
  .target { display: grid; align-content: center; gap: .4rem; width: 13rem; height: 13rem; padding: 1.25rem; border: 2px dashed var(--tint); text-align: center; font-weight: 700; }
  .social { --tint: #d4a74a; border-radius: 6rem 6rem 8px 8px; }
  .node { --tint: #5f9fc9; border-radius: 50%; }
  .hot { border-style: solid; background: color-mix(in srgb, var(--tint) 25%, transparent); }
  .inspect { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 2.5rem; }
  .notes { display: grid; gap: .4rem; width: 18rem; }
  .notes button { display: flex; align-items: center; gap: .5rem; padding: .45rem .75rem; font: inherit; font-size: .9rem; color: var(--ink); background: var(--panel); border: 0; border-left: 5px solid var(--tint); }
  .notes button[aria-pressed='true'] { background: color-mix(in srgb, var(--tint) 35%, var(--panel)); }
  dl { margin: .5rem 0 0; }
  dt { font-family: var(--font-display); color: var(--gold); font-size: .9rem; }
  dd { margin: 0 0 .6rem; font-size: .9rem; line-height: 1.35; }
  @media (prefers-reduced-motion: reduce) { .drag { transition: none; } }
</style>
