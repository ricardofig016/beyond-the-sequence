<script lang="ts">
  import gsap from 'gsap';

  let { onAbandon, onClose }: { onAbandon: () => void; onClose: () => void } = $props();

  let dialog: HTMLDialogElement;

  function open(element: HTMLDialogElement) {
    element.showModal();
    const entrance = gsap.from(element, { opacity: 0, scale: 0.92, duration: 0.18, ease: 'back.out(1.6)' });
    return () => entrance.kill();
  }

  // The dialog must close while still on the page, or focus does not return to the button that opened it.
  const close = () => dialog.close();

  function backdropClick(event: MouseEvent) {
    if (event.target === dialog) close();
  }
</script>

<dialog bind:this={dialog} {@attach open} onclose={onClose} onclick={backdropClick} aria-labelledby="settings-title">
  <div class="panel engraved">
    <h2 id="settings-title">Settings</h2>
    <button class="btn" onclick={onAbandon}>Abandon run</button>
    <!-- svelte-ignore a11y_autofocus (the harmless choice takes focus in a modal) -->
    <button class="btn ghost" autofocus onclick={close}>Return</button>
  </div>
</dialog>

<style>
  dialog {
    padding: 0;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: linear-gradient(#1b151e, #120e14);
    color: var(--ink);
    box-shadow: 0 20px 60px rgb(0 0 0 / 0.8);
  }

  dialog::backdrop {
    background: rgb(6 4 8 / 0.75);
  }

  .panel {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
    min-width: 19rem;
    padding: 2.5rem 3rem;
  }

  h2 {
    margin: 0 0 0.5rem;
    text-align: center;
    letter-spacing: 0.15em;
    color: var(--gold-bright);
  }
</style>
