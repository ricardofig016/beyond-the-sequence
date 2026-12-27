<script lang="ts">
  import CardArt from './CardArt.svelte';
  import { getCardDefinition } from '../content/cards.ts';
  import type { CardId, ChallengeType } from '../content/cards.ts';

  let { cardId }: { cardId: CardId } = $props();
  const definition = $derived(getCardDefinition(cardId));
  const category = $derived(definition.origin ? 'pathway' : 'generic');

  const challengeLabels: Record<ChallengeType, string> = {
    combat: 'Combat',
    social: 'Social',
    investigation: 'Investigation',
  };
  const effects = $derived(
    (Object.keys(challengeLabels) as ChallengeType[]).flatMap((type) => {
      const effect = definition[type];
      if (!effect) return [];
      const methods = 'methods' in effect ? effect.methods : undefined;
      return [{ type, label: challengeLabels[type], methods, text: effect.text }];
    }),
  );
</script>

<article class="card {category}">
  <div class="cost" aria-label="Cost {definition.cost}">{definition.cost}</div>
  <h4 class="name">{definition.name}</h4>
  <div class="art {cardId}" aria-hidden="true"><CardArt id={cardId} /></div>
  <span class="category">{category}</span>
  <dl class="effects">
    {#each effects as effect (effect.type)}
      <div class="effect {effect.type}">
        <dt>{effect.label}</dt>
        {#if effect.methods}<dd class="methods">{effect.methods.join(', ')}</dd>{/if}
        <dd>{effect.text}</dd>
      </div>
    {/each}
  </dl>
</article>

<style>
  .card {
    --frame: #6e5a3c;
    position: relative;
    width: 11.5rem;
    aspect-ratio: 5 / 7;
    padding: 0.55rem;
    display: flex;
    flex-direction: column;
    border-radius: 0.7rem;
    background: linear-gradient(160deg, #2b2320, #14100f);
    border: 2px solid var(--frame);
    box-shadow: inset 0 0 0 3px #0d0a09, inset 0 0 0 4px color-mix(in srgb, var(--frame) 60%, transparent),
      0 10px 24px rgb(0 0 0 / 0.55);
    color: var(--ink);
    user-select: none;
  }

  .card.pathway {
    --frame: var(--accent);
  }

  .cost {
    position: absolute;
    top: -0.6rem;
    left: -0.6rem;
    width: 2.1rem;
    height: 2.1rem;
    display: grid;
    place-items: center;
    border-radius: 50%;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.1rem;
    color: #fff4da;
    background: radial-gradient(circle at 35% 30%, #6b8fd6, #23345e 70%);
    border: 2px solid var(--gold);
    box-shadow: 0 2px 8px rgb(0 0 0 / 0.6);
    text-shadow: 0 1px 2px #000;
  }

  .name {
    margin: 0.1rem 0 0.4rem;
    padding: 0.25rem 0.4rem;
    text-align: center;
    font-size: 0.82rem;
    letter-spacing: 0.05em;
    background: linear-gradient(90deg, transparent, #3c2f24 15%, #3c2f24 85%, transparent);
    border-block: 1px solid var(--frame);
  }

  .art {
    flex: 0 0 auto;
    height: 4.4rem;
    border: 1px solid #000;
    border-radius: 0.3rem;
    background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--frame) 35%, #1a1418), #0b0809);
    display: grid;
    place-items: center;
  }

  .punch { --frame: #e64931; }
  .revolver { --frame: #edac53; }
  .caution { --frame: #4aa391; }
  .insight { --frame: #9272dd; }

  .category {
    margin: 0.3rem 0 0.25rem;
    text-align: center;
    font-family: var(--font-display);
    font-size: 0.6rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .effects {
    flex: 1;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    font-size: 0.88rem;
    line-height: 1.25;
  }

  .effect {
    padding: 0.2rem 0.35rem;
    border-left: 2px solid var(--tint);
    background: color-mix(in srgb, var(--tint) 10%, transparent);
  }

  .effect.combat {
    --tint: #c95b4a;
  }

  .effect.social {
    --tint: #d4a74a;
  }

  .effect.investigation {
    --tint: #5f9fc9;
  }

  dt {
    font-family: var(--font-display);
    font-size: 0.64rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--tint);
  }

  dd {
    margin: 0;
  }

  .methods {
    text-transform: capitalize;
    color: var(--muted);
  }
</style>
