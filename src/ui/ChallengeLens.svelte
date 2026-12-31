<script lang="ts">
  // One lens over a whole set of cards: read them all as one challenge, with a click or the keys 1 to 3.
  import { challengeInfo, challengeTypes } from './challenges.ts';
  import type { ChallengeType } from '../content/cards.ts';

  interface Props {
    /** The challenge the set is read as. */
    value: ChallengeType;
    /** Also called when the current one is chosen again, to reset cards switched on their own. */
    onread: (challenge: ChallengeType) => void;
  }
  let { value, onread }: Props = $props();

  function keys(event: KeyboardEvent) {
    const target = event.target;
    if (event.ctrlKey || event.metaKey || event.altKey || (target instanceof Element && target.closest('input, select, textarea'))) return;
    const type = challengeTypes[Number(event.key) - 1];
    if (type) onread(type);
  }
</script>

<svelte:window onkeydown={keys} />

<div role="group" aria-label="Read the cards as">
  {#each challengeTypes as type, index (type)}
    {@const info = challengeInfo[type]}
    <button type="button" style:--tint={info.tint} aria-pressed={value === type} aria-label={info.label} title={info.label} onclick={() => onread(type)}><info.icon size={22} /><kbd>{index + 1}</kbd></button>
  {/each}
</div>

<style>
  div { display: inline-flex; gap: .4rem; }
  button { display: flex; align-items: center; gap: .5rem; height: auto; padding: .5rem 1rem; border: 2px solid var(--tint); border-radius: 4px; background: var(--panel); color: var(--tint); }
  button[aria-pressed='true'] { background: var(--tint); color: #180f0b; }
  kbd { font: 700 .8rem var(--font-display); }
</style>
