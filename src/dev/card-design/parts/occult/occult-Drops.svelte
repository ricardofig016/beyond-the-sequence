<script lang="ts">
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import type { CardModel, ChallengeType } from '../../model.ts';

  interface Props {
    card: CardModel;
    challenge: ChallengeType;
    onchallenge: (challenge: ChallengeType) => void;
    /** `wax` drops in the challenge's tint, or `bone` studs that only the shown one fills with wax. */
    look: 'wax' | 'bone';
  }
  let { card, challenge, onchallenge, look }: Props = $props();

  // Leaving the row goes back to what the card showed before, unless a click pinned the peek.
  let home: ChallengeType | null = null;
  const leave = () => { if (home) onchallenge(home); home = null; };
</script>

<div class={look} role="group" aria-label="Challenges" onpointerenter={() => (home = challenge)} onpointerleave={leave}>
  {#each challengeTypes as type (type)}
    {@const entry = challengeInfo[type]}
    <!-- An absent challenge is still a place to point at: its drop is an empty ring with the struck mark. -->
    <button type="button" class:absent={!card.challenges[type]} style:--tint={entry.tint} aria-pressed={challenge === type}
      aria-label="{entry.label}{card.challenges[type] ? '' : ': no use'}" title={entry.label}
      onpointerenter={() => onchallenge(type)} onfocus={() => onchallenge(type)}
      onclick={(event) => { event.stopPropagation(); home = null; onchallenge(type); }}><span><entry.icon size={27} strokeWidth={2.4} /></span></button>
  {/each}
</div>

<style>
  div { display: flex; width: 100%; height: 100%; }
  button { flex: 1; min-width: 0; display: grid; place-items: center; padding: 0; border: 0; background: none; }
  span { position: relative; display: grid; place-items: center; width: 45px; height: 45px; transition: scale .12s, translate .12s; }
  .wax span { color: #22130c; background: var(--tint); border-radius: 46% 54% 50% 50% / 55% 48% 52% 45%; box-shadow: inset 0 0 0 3px #0004, inset 0 3px 3px #fff5, 0 0 0 2px #1c100b, 0 3px 5px #0008; }
  .bone span { color: color-mix(in srgb, var(--tint) 68%, #1b1008); border-radius: 50%; background: #f1e8d2; box-shadow: 0 0 0 3px #1b1411, inset 0 -3px 5px #6a543466, 0 3px 4px #0006; }
  .bone [aria-pressed='true'] span { color: #241a14; background: var(--tint); box-shadow: 0 0 0 4px #1b1411, inset 0 0 0 3px #fff6, 0 4px 7px #0008; }
  [aria-pressed='true'] span { scale: 1.2; translate: 0 -3px; }
  .absent span { opacity: .75; color: #4b3b2c; background: #cdbd9a; box-shadow: 0 0 0 2px #4b3b2c; }
  .bone .absent span { background: #cfc4ab; }
  .absent span::after { content: ''; position: absolute; width: 46px; height: 3px; background: #2a1c12; rotate: -45deg; }
  .absent[aria-pressed='true'] span { background: #e6d9ba; }
  button:focus-visible span { outline: 4px solid #fff1b8; outline-offset: 5px; }
</style>
