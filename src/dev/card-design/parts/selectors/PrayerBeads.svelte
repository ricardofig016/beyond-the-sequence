<script lang="ts">
  // Prayer drum's selector. Hovering a bead previews, leaving restores, a click pins and never plays.
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import type { CardModel, ChallengeType } from '../../model.ts';
  import { peek } from '../turning/turning-peek.ts';

  interface Props {
    card: CardModel;
    challenge: ChallengeType;
    onchallenge: (challenge: ChallengeType) => void;
  }
  let { card, challenge, onchallenge }: Props = $props();
  const beads = peek(() => ({ card, challenge, onchallenge }));
</script>

<div role="group" aria-label="Challenges" {...beads.group}>
  {#each challengeTypes as type (type)}
    {@const info = challengeInfo[type]}
    {#if card.challenges[type]}
      <button type="button" style:--tint={info.tint} aria-pressed={challenge === type} aria-label="Show {info.label}"
        onpointerenter={() => beads.show(type)} onfocus={() => beads.show(type)} onclick={(event) => beads.pin(event, type)}>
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
