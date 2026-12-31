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
    label?: string;
  }
  let { front: Front, card, room, scale, label }: Props = $props();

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
  {#if label !== undefined || overflows}
    <figcaption class:bad={overflows}>{[label, overflows && 'does not fit'].filter(Boolean).join(' · ')}</figcaption>
  {/if}
</figure>

<style>
  figure { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  figcaption { font-size: .85rem; color: var(--muted); }
  .bad { color: var(--health); }
</style>
