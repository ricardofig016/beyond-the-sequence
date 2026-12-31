<script lang="ts" module>
  export const meta = { title: 'Aureole gilded dark III', group: 'Aureole', kind: 'front' as const };
</script>

<script lang="ts">
  import CardFace from '../../../../ui/card/CardFace.svelte';
  import PrayerBeads from '../../parts/selectors/PrayerBeads.svelte';
  import type { FrontProps } from '../../model.ts';

  let props: FrontProps = $props();
</script>

<CardFace {...props} dark calm symbolSize={224}>
  {#snippet selector()}<PrayerBeads card={props.card} challenge={props.challenge} onchallenge={props.onchallenge} />{/snippet}
</CardFace>
