<script lang="ts">
  // Hovering a bead previews, leaving restores, a click pins and never plays.
  import { challengeInfo, challengeTypes } from '../challenges.ts';
  import type { ChallengeType } from '../../content/cards.ts';
  import type { CardModel } from './model.ts';

  interface Props {
    card: CardModel;
    challenge: ChallengeType;
    /** Leave unset for beads that only show which challenges the card has. */
    onchallenge?: (challenge: ChallengeType) => void;
  }
  let { card, challenge, onchallenge }: Props = $props();

  let home: ChallengeType | null = null;
  function show(type: ChallengeType) {
    home ??= challenge;
    onchallenge?.(type);
  }
  function restore() {
    if (home) onchallenge?.(home);
    home = null;
  }
  function pin(event: Event, type: ChallengeType) {
    if (!onchallenge) return;
    event.stopPropagation();
    home = type;
    onchallenge(type);
  }
  function left(event: FocusEvent & { currentTarget: HTMLElement }) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) restore();
  }
</script>

<div role="group" aria-label="Challenges" onpointerleave={restore} onfocusout={left}>
  {#each challengeTypes as type (type)}
    {@const info = challengeInfo[type]}
    {#if card.challenges[type]}
      <button type="button" style:--tint={info.tint} aria-pressed={challenge === type} aria-label="Show {info.label}" tabindex={onchallenge ? 0 : -1}
        onpointerenter={() => show(type)} onfocus={() => show(type)} onclick={(event) => pin(event, type)}>
        <span><info.icon size={26} strokeWidth={2.3} /></span>
      </button>
    {:else}
      <i class:current={challenge === type} aria-hidden="true"><span></span></i>
    {/if}
  {/each}
</div>

<style>
  div { display: flex; justify-content: space-between; width: 100%; height: 100%; }
  button, i { display: grid; place-items: center; width: 68px; height: 54px; padding: 0; border: 0; background: none; }
  span { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; border: 3px solid #d9c9a0; background: #241a1f; color: var(--tint); box-shadow: 0 0 0 3px #0d080b, 0 4px 6px #000a; transition: scale .14s, translate .14s; }
  button[aria-pressed='true'] span { background: var(--tint); color: #180e0b; border-color: #fff3c8; scale: 1.14; translate: 0 -3px; }
  button:focus-visible span { outline: 4px solid #fff; outline-offset: 4px; }
  i span { width: 20px; height: 20px; border: 2px dashed #a99c84; background: #0d080b; }
  i.current span { width: 34px; height: 34px; }
  @media (prefers-reduced-motion: reduce) { span { transition: none; } }
</style>
