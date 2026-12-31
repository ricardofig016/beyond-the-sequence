<!-- Replaces the browser's slow `title` tooltips with one that appears almost at once. Mount it once per page.
     SVG elements have no `title` attribute, so they use `data-tip`. -->
<script lang="ts">
  let tip: HTMLElement;
  let text = $state('');
  let anchor: HTMLElement | null = null;
  let timer: ReturnType<typeof setTimeout>;
  let hiddenAt = 0;

  function over(event: PointerEvent) {
    const found = (event.target as Element).closest<HTMLElement>('[title], [data-tip]');
    if (found === anchor) return;
    hide();
    if (!found) return;
    // Moving the title away keeps the native tooltip from appearing on top of this one.
    if (found.title) {
      found.dataset.tip = found.title;
      found.setAttribute('aria-description', found.title);
      if (!found.hasAttribute('aria-label') && !found.textContent?.trim()) found.setAttribute('aria-label', found.title);
      found.removeAttribute('title');
    }
    anchor = found;
    timer = setTimeout(show, Date.now() - hiddenAt < 300 ? 0 : 90);
  }

  function show() {
    if (!anchor?.isConnected) return;
    text = anchor.dataset.tip ?? '';
    tip.textContent = text;
    tip.showPopover();
    const box = anchor.getBoundingClientRect();
    tip.style.left = `${Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, box.x + box.width / 2 - tip.offsetWidth / 2))}px`;
    tip.style.top = `${box.y > tip.offsetHeight + 16 ? box.y - tip.offsetHeight - 8 : box.bottom + 8}px`;
  }

  function hide() {
    clearTimeout(timer);
    anchor = null;
    if (tip?.matches(':popover-open')) {
      hiddenAt = Date.now();
      tip.hidePopover();
    }
  }
</script>

<svelte:document onpointerover={over} onpointerdown={hide} onscrollcapture={hide} />

<div popover="manual" role="tooltip" bind:this={tip}></div>

<style>
  div { position: fixed; inset: auto; margin: 0; max-width: 17rem; padding: .35rem .6rem; border: 1px solid #8a7854; border-radius: 4px; background: #19141d; color: #e8dcc0; font: 400 .9rem/1.3 var(--font-body); pointer-events: none; box-shadow: 0 6px 16px #000a; }
</style>
