<script lang="ts" module>
  export const meta = {
    title: 'Torn leaf',
    kind: 'front' as const,
    note: 'The effect is inked on a torn leaf washed in the challenge’s tint. Point at a wax drop to preview it and move off to go back; a click pins it. Arrow keys on the focused card do the same.',
  };
</script>

<script lang="ts">
  import type { FrontProps } from '../../model.ts';
  import Leaf from '../../parts/challenges/challenges-Leaf.svelte';
  import { step } from '../../parts/challenges/challenges-keys.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();

  function keys(event: KeyboardEvent) {
    const by = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!by) return;
    event.preventDefault();
    onchallenge(step(card, challenge, by));
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<div role="group" aria-label="{card.name}. Left and right arrows show other challenges." tabindex="0" onkeydown={keys}>
  <Leaf {card} {challenge} onpeek={onchallenge} />
</div>

<style>
  div:focus-visible { outline: 5px solid #fff1b8; outline-offset: 8px; }
</style>
