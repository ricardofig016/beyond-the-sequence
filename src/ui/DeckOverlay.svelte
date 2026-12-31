<script lang="ts">
  import gsap from 'gsap';
  import type { Deck } from '../engine/deck.ts';
  import type { Pathway } from '../content/pathways.ts';
  import Card from './Card.svelte';
  import ChallengeLens from './ChallengeLens.svelte';
  import type { ChallengeType } from '../content/cards.ts';

  let { deck, pathway, onClose }: { deck: Deck; pathway: Pathway; onClose: () => void } = $props();

  let lens = $state<ChallengeType>('combat');
  let reads = $state(0);
  function read(type: ChallengeType) {
    lens = type;
    reads += 1;
  }

  let dialog: HTMLDialogElement;
  let closing = false;
  let entrance: gsap.core.Timeline;
  let exit: gsap.core.Timeline | undefined;

  function open(element: HTMLDialogElement) {
    element.showModal();
    entrance = gsap.timeline()
      .from(element, { opacity: 0, duration: 0.15 })
      .from(element.querySelectorAll('.deal'), {
        opacity: 0, y: 60, rotation: () => gsap.utils.random(-8, 8), scale: 0.85,
        duration: 0.3, ease: 'back.out(1.4)', stagger: { amount: 0.12 }, clearProps: 'all',
      }, 0.03);
    return () => {
      entrance.kill();
      exit?.kill();
    };
  }

  function close() {
    if (closing) return;
    closing = true;
    entrance.kill();
    exit = gsap.timeline({ onComplete: () => { dialog.close(); onClose(); } })
      .to(dialog.querySelectorAll('.deal'), { opacity: 0, y: 30, duration: 0.12, stagger: { amount: 0.06 } })
      .to(dialog, { opacity: 0, duration: 0.12 }, '-=0.08');
  }

  function cancel(event: Event) {
    event.preventDefault();
    close();
  }

  function backdropClick(event: MouseEvent) {
    if (event.target === dialog) close();
  }
</script>

<dialog bind:this={dialog} {@attach open} oncancel={cancel} onclick={backdropClick} aria-labelledby="deck-title">
  <div class="panel">
    <header>
      <h2 id="deck-title">Deck</h2>
      <p>{deck.length} cards</p>
      <ChallengeLens value={lens} onread={read} />
    </header>
    <ul class="grid">
      {#each deck as card (card.id)}
        <li class="slot"><div class="lift"><div class="deal">{#key reads}<Card cardId={card.cardId} run={pathway} {lens} />{/key}</div></div></li>
      {/each}
    </ul>
    <!-- svelte-ignore a11y_autofocus (a modal would otherwise focus, and ring, the first card's drop) -->
    <button class="btn return" autofocus onclick={close}>Return</button>
  </div>
</dialog>

<style>
  dialog {
    width: 100vw;
    max-width: none;
    height: 100vh;
    max-height: none;
    margin: 0;
    padding: 0;
    border: none;
    background: rgb(6 4 8 / 0.96);
    color: var(--ink);
    overflow-y: auto;
  }

  dialog::backdrop {
    background: transparent;
  }

  .panel {
    min-height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 3rem 2rem 6rem;
    pointer-events: none;
  }

  .panel > * {
    pointer-events: auto;
  }

  header {
    text-align: center;
    margin-bottom: 2rem;
  }

  h2 {
    font-size: 2.2rem;
    letter-spacing: 0.15em;
    color: var(--gold-bright);
    text-shadow: 0 0 20px rgb(201 164 92 / 0.4);
  }

  header p {
    margin: 0.2rem 0 1rem;
    color: var(--muted);
    font-style: italic;
  }

  .grid {
    list-style: none;
    margin: 0;
    padding: 0;
    max-width: 66rem;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2.2rem 1.6rem;
  }

  .slot:hover { z-index: 1; }

  /* The lifted card ignores the pointer, apart from its beads and tooltips. */
  .lift :global([role='group']) { pointer-events: auto; }

  .return {
    position: fixed;
    bottom: 2rem;
    left: 2rem;
  }
</style>
