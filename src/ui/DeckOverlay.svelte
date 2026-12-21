<script lang="ts">
  import gsap from 'gsap';
  import type { Deck } from '../engine/deck.ts';
  import Card from './Card.svelte';

  let { deck, onClose }: { deck: Deck; onClose: () => void } = $props();

  let dialog: HTMLDialogElement;
  let closing = false;

  function open(element: HTMLDialogElement) {
    element.showModal();
    const timeline = gsap.timeline()
      .from(element, { opacity: 0, duration: 0.25 })
      .from(element.querySelectorAll('.slot'), {
        opacity: 0, y: 60, rotation: () => gsap.utils.random(-8, 8), scale: 0.85,
        duration: 0.45, ease: 'back.out(1.4)', stagger: 0.04, clearProps: 'all',
      }, 0.05);
    return () => timeline.kill();
  }

  function close() {
    if (closing) return;
    closing = true;
    gsap.timeline({ onComplete: onClose })
      .to(dialog.querySelectorAll('.slot'), { opacity: 0, y: 30, duration: 0.18, stagger: 0.015 })
      .to(dialog, { opacity: 0, duration: 0.18 }, '-=0.1');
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
    </header>
    <ul class="grid">
      {#each deck as card (card.id)}
        <li class="slot"><Card cardId={card.cardId} /></li>
      {/each}
    </ul>
    <button class="btn return" onclick={close}>Return</button>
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
    margin: 0.2rem 0 0;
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

  .slot {
    transition: transform 0.2s ease;
  }

  .slot:hover {
    transform: translateY(-8px) scale(1.06);
    z-index: 1;
  }

  .return {
    position: fixed;
    bottom: 2rem;
    left: 2rem;
  }
</style>
