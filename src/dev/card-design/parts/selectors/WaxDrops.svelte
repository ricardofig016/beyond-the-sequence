<script lang="ts">
  // Hovering a drop previews, leaving restores, a click pins and never plays.
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import type { ChallengeType } from '../../../../content/cards.ts';
  import type { CardModel } from '../../../../ui/card/model.ts';

  interface Props {
    card: CardModel;
    challenge: ChallengeType;
    /** Leave unset for drops that only show which challenges the card has. */
    onchallenge?: (challenge: ChallengeType) => void;
  }
  let { card, challenge, onchallenge }: Props = $props();

  let home: ChallengeType | null = null;
  const enter = () => (home = challenge);
  const leave = () => { if (home) onchallenge?.(home); home = null; };
</script>

<div role="group" aria-label="Challenges" onpointerenter={onchallenge ? enter : undefined} onpointerleave={onchallenge ? leave : undefined}>
  {#each challengeTypes as type (type)}
    {@const entry = challengeInfo[type]}
    {#if card.challenges[type]}
      <button type="button" style:--drop={entry.tint} aria-pressed={challenge === type} aria-label="Show {entry.label}" tabindex={onchallenge ? 0 : -1}
        onpointerenter={() => onchallenge?.(type)} onfocus={() => onchallenge?.(type)}
        onclick={(event) => { if (!onchallenge) return; event.stopPropagation(); home = null; onchallenge(type); }}><span><entry.icon size={28} strokeWidth={2.4} /></span></button>
    {:else}
      <i aria-hidden="true"></i>
    {/if}
  {/each}
</div>

<style>
  div { display: flex; width: 100%; height: 100%; }
  button, i { flex: 1; min-width: 0; height: 56px; padding: 0; border: 0; background: none; display: grid; place-items: center; }
  span { display: grid; place-items: center; width: 44px; height: 44px; color: #241510; background: var(--drop); border-radius: 46% 54% 50% 50% / 55% 48% 52% 45%; box-shadow: inset 0 0 0 3px #0004, 0 2px 4px #0007; transition: scale .12s, translate .12s; }
  button[aria-pressed='true'] span { scale: 1.18; translate: 0 -2px; box-shadow: inset 0 0 0 3px #0004, 0 0 0 3px #23161d, 0 4px 8px #0008; }
  button:focus-visible span { outline: 4px solid #fff1b8; outline-offset: 5px; }
  i::after { content: ''; width: 14px; height: 14px; border: 2px dashed #8a7355; border-radius: 50%; }
</style>
