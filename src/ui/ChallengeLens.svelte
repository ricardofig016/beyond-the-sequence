<script lang="ts">
  // One lens over a whole set of cards: read them all as one challenge, with a click or the keys 1 to 3.
  import { challengeInfo, challengeTypes } from './challenges.ts';
  import './hud/material.ts';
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
  <i aria-hidden="true"></i>
  {#each challengeTypes as type, index (type)}
    {@const info = challengeInfo[type]}
    <button type="button" style:--tint={info.tint} aria-pressed={value === type} aria-label={info.label} title={info.label} onclick={() => onread(type)}>
      <span><info.icon size={24} strokeWidth={2.3} /><kbd>{index + 1}</kbd></span>
    </button>
  {/each}
</div>

<style>
  /* Bookmarks hanging from a brass rod. The chosen one is pulled down. */
  div { position: relative; display: inline-flex; align-items: flex-start; gap: 6px; height: 86px; padding: 0 14px; }
  i { position: absolute; z-index: 1; left: 0; right: 0; top: 0; height: 7px; border-radius: 4px; background: var(--brass-rod); box-shadow: 0 2px 4px #000c; }
  button { padding: 0; border: 0; background: none; filter: drop-shadow(0 3px 3px #000b); }
  span { display: flex; flex-direction: column; align-items: center; justify-content: space-between; width: 48px; height: 66px; padding: 14px 0 15px; color: var(--tint); background: linear-gradient(#0006, #0000 30%), color-mix(in oklab, var(--tint) 24%, #17101a); clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 11px), 0 100%); transition: height .22s cubic-bezier(.3,1.4,.5,1), background-color .16s; }
  kbd { font: 700 .65rem var(--font-display); }
  button:hover span { height: 72px; }
  button[aria-pressed='true'] span { height: 84px; color: #180e0b; background: linear-gradient(#0005, #0000 30%), var(--tint); }
  button:focus-visible span { box-shadow: inset 0 0 0 3px #fff1b8; }
</style>
