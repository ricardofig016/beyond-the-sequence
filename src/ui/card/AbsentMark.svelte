<script lang="ts">
  import { challengeInfo } from '../challenges.ts';
  import type { ChallengeType } from '../../content/cards.ts';

  /** Stands where a card's text would be when it has no use in a challenge. */
  let { challenge, size = 60 }: { challenge: ChallengeType; size?: number } = $props();
  const info = $derived(challengeInfo[challenge]);
</script>

<span role="img" aria-label="No use in {info.label}" style:--size="{size}px"><info.icon {size} strokeWidth={1.5} /></span>

<style>
  /* The stroke runs across the magnifying glass's handle, never along it. */
  span { display: grid; place-items: center; width: calc(var(--size) * 1.8); height: calc(var(--size) * 1.4); opacity: .45;
    background: linear-gradient(to bottom right, transparent 48.5%, currentColor 48.5% 51.5%, transparent 51.5%); }
</style>
