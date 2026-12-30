<script lang="ts" module>
  export const meta = {
    title: 'Card states',
    kind: 'study' as const,
    uses: ['room' as const, 'card' as const, 'run' as const],
    note: 'What a card has to tell a player, and how each state looks on the Folio front. Drag the demo card, and use the inspect view with any sidebar card.',
  };
</script>

<script lang="ts">
  import CardStage from '../../../../ui/CardStage.svelte';
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import type { CardModel, ChallengeType, StudyProps } from '../../model.ts';
  import { pathwayRef, stressCards } from '../../samples.ts';
  import Face from '../../parts/states/states-face.svelte';
  import { methodTerms, terms } from '../../parts/states/states-terms.ts';

  let { card, challenge }: StudyProps = $props();

  const generic = stressCards[0].card;
  const base: CardModel = { ...generic, pathways: [pathwayRef('twilight-giant', 9)] };

  const states: { title: string; note: string; card: CardModel; room?: ChallengeType; level?: number; mastered?: boolean; bonus?: number; lifted?: boolean }[] = [
    { title: 'Resting', note: 'Cost, pathway and Sequence, all three challenges.', card: base },
    { title: 'Upgraded twice', note: 'Docs prefer repeatable upgrades, so count them. Raised numbers turn green with ▲.', card: base, level: 2, bonus: 4 },
    { title: 'Golden border: mastered', note: 'Idea: gold only when a card reaches its upgrade cap. The cap is an open question.', card: base, level: 3, mastered: true, bonus: 6 },
    { title: 'Foreign', note: 'Stitched in, with a Stability price tag. The cost per play is only proposed; −2 is illustrative.', card: { ...base, foreign: true, pathways: [pathwayRef('red-priest', 7)] } },
    { title: 'Unaffordable', note: 'Only the seal cracks. The card stays readable for planning.', card: { ...base, affordable: false } },
    { title: 'No effect in this room', note: 'Art goes dark, lit bookmarks show where it works. Unplayed cards stay in hand.', card: base, room: 'investigation' },
    { title: 'Cheaper', note: 'Idea: the docs have no cost changes yet. New cost in green, with "was 1" beside it.', card: { ...base, cost: 0 } },
    { title: 'Dearer and weakened', note: 'Idea. Red with ▼, so colour is not the only cue.', card: { ...base, cost: 2 }, bonus: -2 },
    { title: 'Selected', note: 'Lift and pale light. Never gold, which is permanent.', card: base, lifted: true },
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

  const checklist: ['docs' | 'idea', string, string][] = [
    ['docs', 'What each method does on a match', 'Matching effects resolve before the card text, in alphabetical order.'],
    ['docs', 'Where it can be aimed', 'A card with methods and no investigation text may target gray nodes. Others need green or orange.'],
    ['docs', 'Numbers against this target', 'Receptive doubles the first card, Skeptical weakens later ones, Volatile doubles changes.'],
    ['docs', 'How many times it was upgraded', 'Upgrades should be repeatable. A yes/no flag cannot show that.'],
    ['docs', 'Price in Stability', 'Foreign abilities drain it. A cost on each play is proposed.'],
    ['idea', 'Card rules such as Exhaust', 'Not in the docs.'],
    ['idea', 'Rarity', 'An open question. It should not take the golden border.'],
  ];
</script>

<div class="board">
  <h2>States</h2>
  <p class="rule">Permanent facts change the object. Passing states change light and position.</p>
  <div class="states">
    {#each states as state (state.title)}
      <figure>
        <div class:lifted={state.lifted}>
          <CardStage scale={0.5}><Face card={state.card} challenge={state.room ?? 'combat'} onchallenge={() => {}} level={state.level} mastered={state.mastered} bonus={state.bonus} /></CardStage>
        </div>
        <figcaption><strong>{state.title}</strong>{state.note}</figcaption>
      </figure>
    {/each}
  </div>

  <h2>Dragged</h2>
  <p class="rule">Drag the card onto a target. It switches to that challenge and shows the result before you let go.</p>
  <div class="demo">
    <div class="drag" class:dragging={drag} role="group" aria-label="Draggable card" style:translate={drag ? `${drag.x}px ${drag.y}px` : '0 0'}
      onpointerdown={down} onpointermove={move} onpointerup={release} onpointercancel={release} onlostpointercapture={release}>
      <CardStage scale={0.5}><Face card={demo} challenge={demoRoom} onchallenge={(next) => (peek = next)} bonus={over === 'opponent' ? 1 : 0} matched={over === 'node' ? 'divination' : null} /></CardStage>
    </div>
    <div class="target social" class:hot={over === 'opponent'} data-target="opponent"><b>Receptive opponent</b>The first card on them counts double: 1 becomes 2.</div>
    <div class="target node" class:hot={over === 'node'} data-target="node"><b>Divination node</b>The shared method lights up. Interrogation stays dark.</div>
  </div>

  <h2>Inspect</h2>
  <p class="rule">Idea: right-click or long-press a card. A large face, every challenge one click away, and a note for each term.</p>
  <div class="inspect">
    <CardStage scale={0.95}><Face {card} challenge={picked} onchallenge={(next) => (picked = next)} /></CardStage>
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
        {#if card.foreign}<dt>Foreign</dt><dd>From a pathway that is not yours. A Stability cost per play is proposed.</dd>{/if}
        {#if card.upgraded}<dt>Upgraded</dt><dd>Idea: list the printed values here, next to the current ones.</dd>{/if}
      </dl>
    </div>
  </div>

  <h2>Easy to forget</h2>
  <table>
    <tbody>
      {#each checklist as [source, what, why] (what)}
        <tr><td class={source}>{source === 'docs' ? 'In docs' : 'Idea'}</td><th scope="row">{what}</th><td>{why}</td></tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .board { display: grid; gap: .75rem; max-width: 60rem; margin: 0 auto; }
  h2 { margin: 1.5rem 0 0; font-size: 1.4rem; }
  .rule { margin: 0 0 .75rem; color: var(--muted); }
  .states { display: grid; grid-template-columns: repeat(auto-fit, 13rem); justify-content: center; gap: 2rem 3rem; max-width: 46rem; margin: 0 auto; }
  figure { margin: 0; width: 13rem; display: grid; justify-items: center; align-content: start; gap: 1rem; }
  figcaption { font-size: .85rem; line-height: 1.35; color: var(--muted); text-align: center; }
  figcaption strong { display: block; color: var(--ink); font-size: .95rem; }
  .lifted { translate: 0 -10px; filter: drop-shadow(0 0 3px #fff) drop-shadow(0 0 10px #9fd4ff); }
  .demo { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 3rem; min-height: 19rem; }
  .drag { position: relative; z-index: 2; cursor: url('../../../../art/cursors/brass-hand.svg') 11 3, grab; touch-action: none; user-select: none; transition: translate .22s cubic-bezier(.2, .9, .3, 1.2), scale .15s, rotate .15s; }
  .drag.dragging { scale: .85; rotate: 3deg; transition: scale .15s, rotate .15s; filter: drop-shadow(0 18px 14px rgb(0 0 0 / .7)); }
  .target { display: grid; align-content: center; gap: .4rem; width: 13rem; height: 13rem; padding: 1.25rem; border: 2px dashed var(--tint); text-align: center; font-size: .85rem; }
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
  table { border-collapse: collapse; font-size: .9rem; }
  th, td { padding: .45rem .75rem; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
  .docs { color: #8fd0a0; white-space: nowrap; }
  .idea { color: #d4a74a; white-space: nowrap; }
  @media (prefers-reduced-motion: reduce) { .drag { transition: none; } }
</style>
