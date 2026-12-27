<script lang="ts" module>
  // Browsing from one token to the next shows the next tooltip at once.
  let hiddenAt = 0;
</script>

<script lang="ts">
  import { methodInfo } from '../../../../ui/challenges.ts';
  import type { InvestigationMethod } from '../../model.ts';
  import { methodEffects } from './challenges-methods.ts';

  let { method, size = 44, lit = false }: { method: InvestigationMethod; size?: number; lit?: boolean } = $props();
  const info = $derived(methodInfo[method]);
  let tip: HTMLElement;
  let timer: ReturnType<typeof setTimeout>;

  function show(anchor: HTMLElement, delay: number) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const box = anchor.getBoundingClientRect();
      tip.showPopover();
      // The popover sits in the top layer, so the card's scale and clipping do not reach it.
      tip.style.left = `${Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, box.x + box.width / 2 - tip.offsetWidth / 2))}px`;
      tip.style.top = `${box.y > tip.offsetHeight + 16 ? box.y - tip.offsetHeight - 8 : box.bottom + 8}px`;
    }, Date.now() - hiddenAt < 300 ? 0 : delay);
  }
  function hide() {
    clearTimeout(timer);
    if (tip?.matches(':popover-open')) { hiddenAt = Date.now(); tip.hidePopover(); }
  }
</script>

<button type="button" class:lit style:--size="{size}px" aria-label="{info.label}. {methodEffects[method]}"
  onpointerenter={(e) => show(e.currentTarget, 350)} onpointerleave={hide} onfocus={(e) => show(e.currentTarget, 0)} onblur={hide}>
  <info.icon size={Math.round(size * .6)} strokeWidth={2.25} />
</button>
<span class="tip" popover="manual" bind:this={tip}><b><info.icon size={18} /> {info.label}</b>{methodEffects[method]}</span>

<style>
  /* Drawn like a node on the investigation board, so the same token is met in both places. */
  button {
    flex: none; display: grid; place-items: center; width: var(--size); height: var(--size); padding: 0; cursor: help;
    border: 3px solid #d9ecf7; border-radius: 50%; color: #eaf7ff; background: radial-gradient(circle at 40% 30%, #3f6f93, #122230 80%);
    box-shadow: 0 0 0 3px #122230, 0 3px 6px rgb(0 0 0 / .5);
  }
  button.lit { box-shadow: 0 0 0 3px #122230, 0 0 16px 6px #8fd0ff; }
  .tip {
    position: fixed; inset: auto; margin: 0; width: 17rem; padding: .6rem .75rem; border: 1px solid #5f9fc9; border-radius: 4px;
    background: #101a23; color: #e8f2f8; font: 400 .9rem/1.35 var(--font-body); text-align: left; box-shadow: 0 8px 20px #000a;
  }
  .tip:popover-open { display: grid; gap: .25rem; }
  .tip b { display: flex; align-items: center; gap: .35rem; font-family: var(--font-display); color: #a9d8f8; }
</style>
