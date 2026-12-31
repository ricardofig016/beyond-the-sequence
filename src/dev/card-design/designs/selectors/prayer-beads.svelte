<script lang="ts" module>
  export const meta = { title: 'Prayer beads', kind: 'selector' as const };
</script>

<script lang="ts">
  import type { SelectorProps } from '../../model.ts';
  import PrayerBeads from '../../../../ui/card/ChallengeBeads.svelte';

  let { card, challenge, onchallenge }: SelectorProps = $props();
</script>

<PrayerBeads {card} {challenge} {onchallenge} />
