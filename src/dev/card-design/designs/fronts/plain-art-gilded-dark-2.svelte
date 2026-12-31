<script lang="ts" module>
  export const meta = { title: 'Aureole gilded dark II', group: 'Aureole', kind: 'front' as const };
</script>

<script lang="ts">
  import Gilded from '../../parts/plain-art/Gilded.svelte';
  import PrayerBeads from '../../../../ui/card/ChallengeBeads.svelte';
  import type { FrontProps } from '../../model.ts';

  let props: FrontProps = $props();
</script>

<Gilded {...props} dark calm>
  {#snippet selector()}<PrayerBeads card={props.card} challenge={props.challenge} onchallenge={props.onchallenge} />{/snippet}
</Gilded>
