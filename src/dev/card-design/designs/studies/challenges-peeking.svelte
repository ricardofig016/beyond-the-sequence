<script lang="ts" module>
  export const meta = {
    title: 'Peeking without playing',
    kind: 'study' as const,
    uses: ['room' as const, 'card' as const, 'run' as const],
    note: 'Four ways to read a card’s other effects, each with a play counter to catch accidents, then how they carry into the hand, deck view and reward screen.',
  };
</script>

<script lang="ts">
  import CardStage from '../../../../ui/CardStage.svelte';
  import { challengeInfo, challengeTypes, methodInfo, methodNames } from '../../../../ui/challenges.ts';
  import type { CardModel, ChallengeType, InvestigationMethod, StudyProps } from '../../model.ts';
  import Leaf from '../../parts/challenges/challenges-Leaf.svelte';
  import Method from '../../parts/challenges/challenges-Method.svelte';
  import { presentOn, step } from '../../parts/challenges/challenges-keys.ts';
  import { methodEffects } from '../../parts/challenges/challenges-methods.ts';
  import { stressCards } from '../../samples.ts';
  import { present } from '../../pathway.ts';

  let { card, challenge, run }: StudyProps = $props();

  const options = [
    { id: 'drops', title: 'A. Point at a wax drop', how: 'Hover previews, leaving restores. A click pins it and never plays. Keys: ← → or Tab to a drop.', good: 'One move to look, none to undo.', bad: 'Targets are small in a tight fan.' },
    { id: 'wheel', title: 'B. Scroll or right-click', how: 'The wheel or right button turns the whole card. It resets when you leave. Keys: ← →.', good: 'The whole card is the target.', bad: 'Nothing on the card says so, and it steals page scroll.' },
    { id: 'corner', title: 'C. Turn the corner', how: 'The corner cycles the effects and never plays. Keys: Tab to the corner, Enter.', good: 'Visible and works on touch.', bad: 'One at a time; a near miss plays the card.' },
    { id: 'slips', title: 'D. Unfold beside', how: 'Rest the pointer or focus on the card. Its other effects hang beside it; the card never changes.', good: 'All at once, with no state.', bad: 'Covers the neighbouring card.' },
  ] as const;

  type Option = (typeof options)[number]['id'];
  // A peek is forgotten when the room changes.
  let peeks = $derived.by(() => {
    void challenge;
    const fresh = $state<Partial<Record<string, ChallengeType>>>({});
    return fresh;
  });
  let plays = $state<Record<string, number>>({});
  const shown = (key: string) => peeks[key] ?? challenge;
  const peek = (key: string, type: ChallengeType) => (peeks[key] = type);
  const rest = (key: string) => delete peeks[key];
  const play = (key: string) => (plays[key] = (plays[key] ?? 0) + 1);

  function keys(event: KeyboardEvent, key: string, model: CardModel, counter = key) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') peek(key, step(model, shown(key), event.key === 'ArrowRight' ? 1 : -1));
    else if (event.key === 'Escape') rest(key);
    else if ((event.key === 'Enter' || event.key === ' ') && event.target === event.currentTarget) play(counter);
    else return;
    event.preventDefault();
  }

  function left(event: FocusEvent & { currentTarget: HTMLElement }, key: string) {
    if (!event.currentTarget.contains(event.relatedTarget as Node)) rest(key);
  }

  function wheel(node: HTMLElement, key: Option) {
    const listen = (event: WheelEvent) => {
      if (key !== 'wheel') return;
      event.preventDefault();
      peek(key, step(card, shown(key), Math.sign(event.deltaY) || 1));
    };
    node.addEventListener('wheel', listen, { passive: false });
    return { destroy: () => node.removeEventListener('wheel', listen) };
  }

  const stress = (label: string) => present(stressCards.find((entry) => entry.label === label)!.card, run);
  // Deck view: one lens over every card.
  const deck = $derived([card, ...['Generic', 'Longest content', 'Methods only', 'Three pathways'].map(stress)]);
  let lens = $state<ChallengeType>('combat');
  function lensKeys(event: KeyboardEvent) {
    const type = challengeTypes[Number(event.key) - 1];
    if (type) lens = type;
  }

  // Reward screen.
  const offers = ['Generic', 'Longest content', 'One pathway'].map(stress);
  let taken = $state('');

  // The method legend and a few board nodes that answer to it.
  const nodes: InvestigationMethod[][] = [['divination'], ['interrogation', 'deduction'], ['surveillance']];
  const cardMethods = $derived(card.challenges.investigation?.methods.length ? card.challenges.investigation.methods : stress('Longest content').challenges.investigation!.methods);
  let matching = $state(false);
</script>

{#snippet slips(model: CardModel, except: ChallengeType | undefined)}
  <ul class="slips">
    {#each presentOn(model).filter((type) => type !== except) as type (type)}
      {@const info = challengeInfo[type]}
      {@const effect = model.challenges[type]!}
      <li style:--tint={info.tint} aria-label={info.label}>
        <span class="mark"><info.icon size={20} /></span>
        <div>
          {#if effect.methods.length}<span class="row">{#each effect.methods as method (method)}<Method {method} size={28} />{/each}</span>{/if}
          {effect.text}
        </div>
      </li>
    {:else}
      <li class="nothing">No other effects</li>
    {/each}
  </ul>
{/snippet}

<section>
  <h2>Ways to peek</h2>
  <p class="lead">Room: {challengeInfo[challenge].label}. Click a card body (or focus it and press Enter) to play it. Change the card in the sidebar.</p>
  <div class="options">
    {#each options as option (option.id)}
      <article>
        <h3>{option.title}</h3>
        <p>{option.how}</p>
        <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions, a11y_click_events_have_key_events -->
        <div class="hold way-{option.id}" role="group" tabindex="0" aria-label="{option.title}: {card.name}" use:wheel={option.id}
          onclick={() => play(option.id)} onkeydown={(e) => keys(e, option.id, card)}
          onpointerleave={() => (option.id === 'wheel' || option.id === 'corner') && rest(option.id)} onfocusout={(e) => left(e, option.id)}
          oncontextmenu={(e) => { if (option.id !== 'wheel') return; e.preventDefault(); peek(option.id, step(card, shown(option.id), 1)); }}>
          <CardStage scale={0.55}>
            <Leaf {card} challenge={shown(option.id)} onpeek={option.id === 'drops' ? (type) => peek(option.id, type) : undefined} />
          </CardStage>
          {#if option.id === 'corner' && presentOn(card).length}
            {@const next = challengeInfo[step(card, shown(option.id), 1)]}
            <button type="button" class="corner" style:--tint={next.tint} aria-label="Show {next.label}"
              onclick={(e) => { e.stopPropagation(); peek(option.id, step(card, shown(option.id), 1)); }}><next.icon size={18} /></button>
          {/if}
          {#if option.id === 'slips'}{@render slips(card, shown(option.id))}{/if}
        </div>
        <output>Played {plays[option.id] ?? 0} ×</output>
        <dl><dt>For</dt><dd>{option.good}</dd><dt>Against</dt><dd>{option.bad}</dd></dl>
      </article>
    {/each}
  </div>
</section>

<section>
  <h2>Hand: always the room’s effect</h2>
  <p class="lead">A peek is temporary (option A here), so a resting hand never lies about what a click will do. A card with nothing for this room greys out and shows the challenge struck through.</p>
  <div class="hand">
    {#each deck as model, index (index)}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions, a11y_click_events_have_key_events -->
      <div class="fan" style:--turn="{(index - 2) * 4}deg" style:--drop="{(index - 2) ** 2 * 5}px" role="group" tabindex="0" aria-label={model.name}
        onclick={() => play('hand')} onkeydown={(e) => keys(e, `hand${index}`, model, 'hand')} onpointerleave={() => rest(`hand${index}`)} onfocusout={(e) => left(e, `hand${index}`)}>
        <CardStage scale={0.5}><Leaf card={model} challenge={shown(`hand${index}`)} onpeek={(type) => peek(`hand${index}`, type)} /></CardStage>
      </div>
    {/each}
  </div>
  <output>Played {plays.hand ?? 0} ×</output>
</section>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section onkeydown={lensKeys} aria-label="Deck view">
  <h2>Deck view: one lens for every card</h2>
  <p class="lead">Keys 1, 2, 3 while focus is here. The choice sticks while you browse, and no card carries its own mode.</p>
  <div class="lens" role="group" aria-label="Read the deck as">
    {#each challengeTypes as type, index (type)}
      {@const info = challengeInfo[type]}
      <button style:--tint={info.tint} aria-pressed={lens === type} aria-label={info.label} onclick={() => (lens = type)}><info.icon size={22} /><kbd>{index + 1}</kbd></button>
    {/each}
  </div>
  <div class="deck">
    {#each deck as model, index (index)}<CardStage scale={0.5}><Leaf card={model} challenge={lens} /></CardStage>{/each}
  </div>
</section>

<section>
  <h2>Reward: everything open</h2>
  <p class="lead">Choosing a card means judging all of it, so each offer lists its other effects underneath. No peeking needed.</p>
  <div class="offers">
    {#each offers as model, index (index)}
      {@const lead = model.challenges[challenge] ? challenge : presentOn(model)[0]}
      <div class="offer">
        <CardStage scale={0.55}><Leaf card={model} challenge={lead ?? challenge} /></CardStage>
        {@render slips(model, lead)}
        <button class="take" aria-pressed={taken === model.name} onclick={() => (taken = model.name)}>Take {model.name}</button>
      </div>
    {/each}
  </div>
</section>

<section>
  <h2>Learning the method marks</h2>
  <p class="lead">A method is drawn as a small board node, never written on the card. The player meets the word in a tooltip (hover or Tab to any mark), in a legend in the investigation room, and by watching matching nodes light up while aiming.</p>
  <ul class="legend">
    {#each methodNames as method (method)}
      <li><Method {method} size={44} /><div><b>{methodInfo[method].label}</b>{methodEffects[method]}</div></li>
    {/each}
  </ul>
  <div class="board">
    <button class="played" onpointerenter={() => (matching = true)} onpointerleave={() => (matching = false)} onfocus={() => (matching = true)} onblur={() => (matching = false)}>
      Hover or focus to aim this card
      <span class="row">{#each cardMethods as method (method)}{@const info = methodInfo[method]}<span class="mini"><info.icon size={20} /></span>{/each}</span>
    </button>
    {#each nodes as methods, index (index)}
      <div class="node" class:hit={matching && methods.some((method) => cardMethods.includes(method))}>
        {#each methods as method (method)}<Method {method} size={36} lit={matching && cardMethods.includes(method)} />{/each}
      </div>
    {/each}
  </div>
</section>

<style>
  section { margin-bottom: 3rem; text-align: center; }
  h2 { margin: 0 0 .25rem; font-size: 1.25rem; }
  h3 { margin: 0; font-size: 1rem; }
  p { margin: 0; color: var(--muted); }
  .lead { max-width: 46rem; margin: 0 auto 1.25rem; }
  .options { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem; }
  article { display: grid; grid-template-rows: auto 5.5em auto auto 1fr; justify-items: center; gap: .75rem; padding: 1rem; border: 1px solid var(--line); border-radius: 6px; background: var(--panel); }
  article p { font-size: .88rem; }
  .hold, .fan { position: relative; cursor: url('../../../../art/cursors/brass-hand.svg') 11 3, pointer; }
  .hold:focus-visible, .fan:focus-visible { outline: 3px solid #fff1b8; outline-offset: 6px; }
  output { display: block; margin-top: .5rem; font-variant-numeric: tabular-nums; color: var(--gold); }
  dl { display: grid; grid-template-columns: auto 1fr; gap: .2rem .6rem; margin: 0; font-size: .85rem; text-align: left; align-content: start; }
  dt { color: var(--gold); }
  dd { margin: 0; }
  .corner { position: absolute; right: -4px; bottom: -4px; display: grid; place-items: end; width: 52px; height: 52px; padding: 0 8px 8px 0; border: 0; color: #1d100b; background: var(--tint); clip-path: polygon(100% 0, 100% 100%, 0 100%); }
  .corner:focus-visible { clip-path: none; outline: 3px solid #fff; }
  .slips { display: grid; gap: .4rem; margin: 0; padding: 0; list-style: none; }
  .slips li { display: flex; align-items: center; gap: .5rem; width: 190px; padding: .4rem .6rem; border-left: 5px solid var(--tint); border-radius: 2px 10px 10px 2px; background: color-mix(in srgb, var(--tint) 26%, #171014); color: var(--ink); font-size: .88rem; line-height: 1.25; text-align: left; box-shadow: 0 6px 14px #000a; }
  .slips .nothing { justify-content: center; color: var(--muted); border-color: var(--line); background: #171014; }
  .mark { color: var(--tint); }
  .row { display: flex; justify-content: center; gap: 8px; margin: 3px 0; }
  .hold .slips { position: absolute; right: calc(100% - 24px); top: 45%; z-index: 3; visibility: hidden; opacity: 0; translate: 8px 0; transition: .15s; }
  .hold:is(:hover, :focus-within) .slips { visibility: visible; opacity: 1; translate: 0; transition-delay: .25s; }
  .hand { display: flex; justify-content: center; padding: 1rem 0 2rem; }
  .fan { margin-inline: -8px; translate: 0 var(--drop); rotate: var(--turn); transition: translate .16s, rotate .16s, scale .16s; }
  .fan:is(:hover, :focus-within) { z-index: 2; translate: 0 -20px; rotate: 0deg; scale: 1.15; }
  .lens { display: inline-flex; gap: .4rem; margin-bottom: 1.25rem; }
  .lens button { display: flex; align-items: center; gap: .5rem; padding: .5rem 1rem; border: 2px solid var(--tint); border-radius: 4px; background: var(--panel); color: var(--tint); }
  .lens button[aria-pressed='true'] { background: var(--tint); color: #180f0b; }
  kbd { font: 700 .8rem var(--font-display); }
  .deck, .offers { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 1.5rem; }
  .offer { display: grid; justify-items: center; gap: .75rem; }
  .take { padding: .4rem .9rem; border: 1px solid var(--gold); border-radius: 3px; background: var(--panel); color: var(--ink); }
  .take[aria-pressed='true'] { background: var(--gold); color: var(--bg); }
  .legend { display: grid; grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr)); gap: .9rem; margin: 0 0 1.5rem; padding: 0; list-style: none; text-align: left; }
  .legend li { display: flex; align-items: center; gap: .9rem; font-size: .88rem; }
  .legend b { display: block; }
  .board { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 2rem; }
  .played { padding: .75rem 1rem; border: 1px solid var(--line); border-radius: 6px; background: var(--panel); color: var(--ink); font: inherit; }
  .mini { display: grid; place-items: center; width: 32px; height: 32px; border: 2px solid #d9ecf7; border-radius: 50%; background: #1d3a50; }
  .node { display: flex; gap: 8px; align-items: center; justify-content: center; min-width: 96px; height: 96px; padding: 0 12px; border: 4px solid #d98a36; border-radius: 48px; background: #21160f; transition: box-shadow .15s; }
  .node.hit { box-shadow: 0 0 22px 4px #d98a36; }
</style>
