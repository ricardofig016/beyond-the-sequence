<script lang="ts">
  import type { Component } from 'svelte';
  import CardStage from '../../ui/CardStage.svelte';
  import { fitCheck } from '../../ui/fit.ts';
  import type { CardModel, ChallengeType, FrontProps } from './model.ts';

  interface Props {
    front: Component<FrontProps>;
    card: CardModel;
    room: ChallengeType;
    scale: number;
  }
  let { front: Front, card, room, scale }: Props = $props();

  // Peeking at another challenge lasts until the room changes.
  let peek = $derived(room);
  let overflows = $state(false);
</script>

<figure>
  <div {@attach fitCheck((value) => (overflows = value))}>
    <CardStage {scale}>
      <Front {card} challenge={peek} onchallenge={(challenge) => (peek = challenge)} />
    </CardStage>
  </div>
  {#if overflows}<figcaption>does not fit</figcaption>{/if}
</figure>

<style>
  figure { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  figcaption { font-size: .85rem; color: var(--health); }
</style>
