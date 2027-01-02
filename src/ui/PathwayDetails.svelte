<script lang="ts">
  import gsap from 'gsap';
  import { finalSequence, MAX_CONVERGENCE } from '../engine/convergence.ts';
  import type { SequenceNumber } from '../engine/convergence.ts';
  import { startingCards } from '../engine/deck.ts';
  import { archetypes } from '../content/pathways.ts';
  import type { Pathway } from '../content/pathways.ts';
  import { runRules } from '../content/run.ts';
  import Card from './Card.svelte';
  import { parallax } from './motion.ts';
  import { character, symbol } from './theme.ts';
  import { itemCatalog } from './itemCatalog.ts';

  let { pathway, convergence = $bindable(), onBegin, onBack }: {
    pathway: Pathway; convergence: number; onBegin: () => void; onBack: () => void;
  } = $props();

  const sequences: SequenceNumber[] = [9, 8, 7, 6, 5, 4, 3, 2, 1];
  let picked = $state<SequenceNumber>(9);
  const last = $derived(finalSequence(convergence));
  const viewed = $derived(picked < last ? last : picked);
  const portrait = $derived(pathway.character);
  const portraitName = $derived(portrait?.name.replace(/\s*\([^)]*\)$/, ''));
  const article = $derived(/^[AEIOU]/.test(pathway.sequences[9]) ? 'an' : 'a');

  const stats = [
    { name: 'Health', value: runRules.startingHealth, tint: 'var(--health)' },
    { name: 'Stability', value: runRules.startingStability, tint: 'var(--stability)' },
    { name: 'Spirituality', value: runRules.startingSpirituality, tint: 'var(--spirituality)' },
    { name: 'Money', value: runRules.startingMoney, tint: 'var(--money)' },
  ];
  const cards = $derived(startingCards(runRules.startingDeck, pathway));
  const deck = $derived([...new Set(cards)].map((cardId) => ({
    cardId, copies: cards.filter((id) => id === cardId).length,
  })));

  function reveal(element: HTMLElement) {
    const timeline = gsap.timeline()
      .from(element.querySelector('.portrait'), { opacity: 0, x: 50, duration: 0.45, ease: 'power2.out' })
      .from(element.querySelector('.emblem'), { opacity: 0, scale: 0.75, duration: 0.35, ease: 'back.out(1.6)' }, 0)
      .from(element.querySelectorAll('.reveal'), { opacity: 0, x: 24, duration: 0.25, ease: 'power2.out', stagger: 0.035 }, 0.03);
    return () => timeline.kill();
  }
</script>

<div class="content" {@attach reveal}>
  <div class="portrait">
    {#if portrait}
      <div class="figure" {@attach parallax(3, 1.5)}>
        <div class="character" style:--face="{portrait.face}%" style:--art="url({character(pathway.id)})">
          <img src={character(pathway.id)} alt={portraitName} draggable="false" />
        </div>
      </div>
    {/if}
  </div>
  {#if portraitName}
    <span class="portrait-name" aria-hidden="true">{portraitName}</span>
  {/if}
  <button class="back" onclick={onBack}>Return</button>

  <header>
    <img class="emblem" src={symbol(pathway.id, 'color')} alt="" draggable="false" />
    <div class="reveal">
      <span class="archetype">{pathway.archetype}</span>
      <h2 id="pathway-name">{pathway.name}</h2>
    </div>
  </header>

  <p class="summary reveal">{archetypes[pathway.archetype]}<br />Early powers: {pathway.earlyPowers.toLowerCase()}.</p>

  <dl class="stats reveal">
    {#each stats as stat (stat.name)}
      <div style:--tint={stat.tint}>
        <dt>{stat.name}</dt>
        <dd>{stat.value}</dd>
      </div>
    {/each}
  </dl>

  <section class="reveal">
    <h3>Beyonder characteristic</h3>
    <div class="ladder">
      {#each sequences.filter((sequence) => sequence >= last) as sequence (sequence)}
        <button
          aria-pressed={viewed === sequence}
          aria-label="Sequence {sequence}: {pathway.sequences[sequence]}"
          onclick={() => (picked = sequence)}
        >
          <img src={itemCatalog.potion(pathway.id, sequence)?.image} alt="" draggable="false" />
          <span>{sequence}</span>
        </button>
      {/each}
    </div>
    <div class="characteristic" aria-live="polite">
      <strong>Sequence {viewed}: {pathway.sequences[viewed]}</strong>
      <span>Passive ability: tbd</span>
    </div>
  </section>

  <section class="reveal">
    <h3>Starting deck <span>{cards.length} cards</span></h3>
    <ul class="deck">
      {#each deck as { cardId, copies } (cardId)}
        <li>
          <div class="magnify"><Card {cardId} run={pathway} /></div>
          {#if copies > 1}<span class="copies" aria-label="{copies} copies">×{copies}</span>{/if}
        </li>
      {/each}
    </ul>
  </section>

  <footer class="reveal">
    <button class="begin" onclick={onBegin}>
      <img src={itemCatalog.potion(pathway.id, 9)?.image} alt="" draggable="false" />
      <span>Become {article}<strong>{pathway.sequences[9]}</strong></span>
    </button>
    <div class="convergence" role="group" aria-labelledby="convergence-label">
      <h3 id="convergence-label">Convergence</h3>
      <div class="level">
        <button aria-label="Lower Convergence" disabled={convergence === 0} onclick={() => convergence--}>‹</button>
        <output>{convergence}</output>
        <button aria-label="Raise Convergence" disabled={convergence === MAX_CONVERGENCE} onclick={() => convergence++}>›</button>
      </div>
      <span class="ends">Up to Sequence {last}</span>
    </div>
  </footer>
</div>

<style>
  .content {
    position: relative;
    min-height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.35rem;
    padding: 1.5rem 2rem 1.5rem 3rem;
  }

  .content > :not(.portrait, .portrait-name, .back) {
    position: relative;
  }

  .portrait {
    position: absolute;
    inset: 0;
    overflow: hidden;
    mask-image: linear-gradient(90deg, transparent 25%, #000 75%);
    pointer-events: none;
  }

  .figure {
    position: absolute;
    inset: 0;
  }

  .character {
    position: absolute;
    top: 2.5rem;
    left: 84%;
    width: max-content;
    height: calc(100% - 2.5rem);
    translate: calc(var(--face) * -1) 0;
    isolation: isolate;
    opacity: 0.8;
    filter: brightness(1.25);
    mask-image: linear-gradient(#000 35%, transparent 95%);
  }

  .character img {
    display: block;
    height: 100%;
    max-width: none;
    filter: saturate(0.8);
    pointer-events: auto;
  }

  .character::before,
  .character::after {
    content: '';
    position: absolute;
    z-index: 1;
    inset: 0;
    mask: var(--art) 0 0 / 100% 100% no-repeat;
    pointer-events: none;
  }

  .portrait-name {
    position: absolute;
    z-index: 2;
    top: 1rem;
    right: 7rem;
    padding: 0.3rem 0.75rem;
    border: 1px solid color-mix(in srgb, var(--gold) 32%, transparent);
    background: #100e0de8;
    color: var(--gold-bright);
    font-size: 0.95rem;
    font-style: italic;
    letter-spacing: 0.03em;
    opacity: 0;
    translate: 0 -3px;
    pointer-events: none;
    transition: opacity 120ms ease, translate 120ms ease;
  }

  .content:has(.character img:hover) .portrait-name {
    opacity: 1;
    translate: none;
    transition-delay: 250ms;
  }

  /* The moon is to the left of the panel, so shade falls to the right. */
  .character::before {
    background: linear-gradient(100deg, #d9a89a 25%, color-mix(in srgb, var(--accent) 25%, #6d6a70) 55%, color-mix(in srgb, var(--accent) 15%, #29282e) 90%);
    mix-blend-mode: multiply;
  }

  /* Subtracting a shifted copy of the figure leaves only its left-facing edges. */
  .character::after {
    background: color-mix(in srgb, var(--accent) 35%, #f0705f);
    mask: var(--art) 0 0 / 100% 100% no-repeat, var(--art) 4px 2px / 100% 100% no-repeat;
    mask-composite: subtract;
    mix-blend-mode: screen;
    opacity: 0.5;
  }

  .back {
    position: absolute;
    z-index: 1;
    top: 1rem;
    right: 1.5rem;
    padding: 0.3rem 0.2rem;
    border: 0;
    border-bottom: 1px solid color-mix(in srgb, var(--gold) 50%, transparent);
    background: none;
    font-family: var(--font-display);
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .back:hover {
    color: var(--gold-bright);
    border-color: var(--gold-bright);
  }

  header {
    display: flex;
    align-items: center;
    align-self: flex-start;
    gap: 1.25rem;
  }

  .emblem {
    width: 9rem;
    height: 9rem;
    margin-left: -0.75rem;
    filter: drop-shadow(0 0 22px color-mix(in srgb, var(--accent) 45%, transparent));
  }

  .archetype,
  h3,
  dt {
    font-family: var(--font-display);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
  }

  h2 {
    max-width: 6.2em;
    font-size: clamp(1.8rem, 2.9vw, 2.7rem);
    line-height: 1.15;
    letter-spacing: 0.04em;
    color: color-mix(in srgb, var(--accent) 65%, white);
    text-shadow: 0 0 28px color-mix(in srgb, var(--accent) 50%, transparent), 0 3px 0 #000;
  }

  .summary {
    margin: 0;
    font-size: 1.15rem;
  }

  .stats {
    margin: 0;
    padding-block: 0.7rem;
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
    border-block: 1px solid;
    border-image: linear-gradient(90deg, color-mix(in srgb, var(--accent) 65%, transparent), transparent) 1;
  }

  dt {
    font-size: 0.65rem;
    letter-spacing: 0.1em;
  }

  dd {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.5rem;
    line-height: 1.3;
    color: color-mix(in srgb, var(--tint) 80%, white);
  }

  h3 {
    margin-bottom: 0.6rem;
  }

  h3 span {
    margin-left: 0.5rem;
    font-family: var(--font-body);
    font-size: 0.95rem;
    font-weight: 400;
    font-style: italic;
    letter-spacing: 0;
    text-transform: none;
  }

  .characteristic {
    display: flex;
    flex-direction: column;
    line-height: 1.3;
  }

  .characteristic span {
    font-style: italic;
    color: var(--muted);
  }

  .ladder {
    display: flex;
    margin: 0 0 0.4rem -0.4rem;
  }

  .ladder button {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0.2rem 0.4rem;
    border: 0;
    border-bottom: 2px solid transparent;
    background: none;
  }

  .ladder img {
    height: 2.9rem;
    opacity: 0.75;
    transition: opacity 90ms ease-out;
  }

  .ladder button:is(:hover, [aria-pressed='true']) img {
    opacity: 1;
  }

  .ladder button[aria-pressed='true'] {
    border-color: var(--accent);
    background: linear-gradient(transparent, color-mix(in srgb, var(--accent) 22%, transparent));
  }

  .ladder span {
    font-family: var(--font-display);
    font-size: 0.75rem;
    line-height: 1.3;
    color: var(--muted);
  }

  .deck {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .deck li {
    position: relative;
    --card-scale: 0.3;
  }

  .magnify {
    pointer-events: none;
    transform-origin: 50% 100%;
    transition: transform 140ms ease-out;
  }

  .deck li:first-child .magnify { transform-origin: 0 100%; }
  .deck li:last-child .magnify { transform-origin: 100% 100%; }

  .deck li:is(:hover, :focus-within) {
    z-index: 1;
  }

  /* Once magnified, only the beads and tooltips take the pointer, so the card never covers its neighbours. */
  .deck li:is(:hover, :focus-within) .magnify {
    transform: scale(1.65);
  }

  .deck li:is(:hover, :focus-within) .magnify :global([role='group']) {
    pointer-events: auto;
  }

  .copies {
    position: absolute;
    right: -0.5rem;
    bottom: -0.5rem;
    padding: 0.1rem 0.6rem;
    border-radius: 1rem;
    font-family: var(--font-display);
    font-size: 1.25rem;
    font-weight: 700;
    color: #120e10;
    background: var(--gold-bright);
    pointer-events: none;
  }

  footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .begin {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-left: -0.6rem;
    padding: 0;
    border: 0;
    background: none;
    text-align: left;
  }

  .begin img {
    height: 7rem;
    filter: drop-shadow(0 0 16px color-mix(in srgb, var(--accent) 55%, transparent));
    transition: rotate 120ms ease-out, filter 120ms ease-out;
  }

  .begin span {
    font-size: 1.15rem;
    font-style: italic;
    line-height: 1.2;
  }

  .begin strong {
    display: block;
    font-family: var(--font-display);
    font-size: 1.55rem;
    font-style: normal;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: var(--gold-bright);
  }

  .begin:is(:hover, :focus-visible) img {
    rotate: 6deg;
    filter: drop-shadow(0 0 20px color-mix(in srgb, var(--accent) 90%, transparent));
  }

  .convergence {
    text-align: center;
  }

  .convergence h3 {
    margin: 0;
  }

  .level {
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-display);
  }

  .level output {
    min-width: 2.6rem;
    font-size: 1.9rem;
    line-height: 1.25;
    color: var(--gold-bright);
  }

  .level button {
    width: 2.4rem;
    padding: 0;
    border: 0;
    background: none;
    font-size: 1.9rem;
    line-height: 1.2;
    color: var(--gold);
  }

  .level button:hover:enabled {
    color: var(--gold-bright);
  }

  .level button:disabled {
    opacity: 0.25;
  }

  .ends {
    font-style: italic;
    color: var(--muted);
    white-space: nowrap;
  }

  @media (max-width: 900px) {
    .content {
      padding: 1.5rem;
    }
  }

  @media (max-width: 1350px) {
    .deck li { --card-scale: 0.275; }
  }

  @media (max-height: 850px) {
    .content { gap: 0.85rem; padding-block: 1rem; }
    .emblem { width: 6.5rem; height: 6.5rem; }
    .summary { font-size: 1.05rem; }
    .stats { padding-block: 0.4rem; }
    h3 { margin-bottom: 0.4rem; }
    .ladder img { height: 2.3rem; }
    .begin img { height: 5rem; }
  }

  @media (max-height: 760px) {
    .content { gap: 0.55rem; padding-block: 0.6rem; }
    .emblem { width: 5rem; height: 5rem; }
    .deck li { --card-scale: 0.25; }
  }
</style>
