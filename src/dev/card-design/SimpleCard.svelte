<script lang="ts">
  // A deliberately plain card, so a single element can be judged in use.
  import type { Snippet } from 'svelte';
  import Artwork from './Artwork.svelte';
  import type { CardModel, ChallengeType } from './model.ts';

  interface Props {
    card: CardModel;
    challenge?: ChallengeType;
    /** Top-left corner, overhanging. */
    cost?: Snippet;
    /** Top-right corner, overhanging. */
    crest?: Snippet;
    /** Right edge, over the art. */
    methods?: Snippet;
    /** Along the foot. */
    selector?: Snippet;
  }
  let { card, challenge = 'combat', cost, crest, methods, selector }: Props = $props();
</script>

<article>
  <div class="art"><Artwork {card} /></div>
  <h4 style:font-size="{Math.min(28, 460 / card.name.length)}px">{card.name}</h4>
  <p>{card.challenges[challenge]?.text ?? ''}</p>
  {#if cost}<div class="cost">{@render cost()}</div>{/if}
  {#if crest}<div class="crest">{@render crest()}</div>{/if}
  {#if methods}<div class="methods">{@render methods()}</div>{/if}
  {#if selector}<div class="selector">{@render selector()}</div>{/if}
</article>

<style>
  article { position: relative; width: 360px; height: 504px; border: 5px solid #8c7a58; border-radius: 20px; background: #1d161b; box-shadow: 0 0 0 3px #100b0d; }
  .art { position: absolute; left: 12px; right: 12px; top: 12px; height: 222px; overflow: hidden; border-radius: 10px; background: radial-gradient(circle at 50% 45%, #4a354c, #100a12 80%); }
  h4 { position: absolute; left: 20px; right: 20px; top: 244px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font: 700 28px/40px var(--font-display); }
  p { position: absolute; left: 24px; right: 24px; top: 292px; height: 142px; margin: 0; display: grid; place-items: center; overflow: hidden; text-align: center; font: 600 26px/31px var(--font-body); background: #e6dabb; color: #24150d; border-radius: 10px; padding: 0 12px; }
  .cost { position: absolute; left: -18px; top: -18px; }
  .crest { position: absolute; right: -16px; top: -16px; }
  .methods { position: absolute; right: 2px; top: 110px; display: grid; gap: 8px; }
  .selector { position: absolute; left: 56px; right: 56px; bottom: 6px; height: 56px; }
</style>
