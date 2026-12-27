<script lang="ts">
  import CardArt from './CardArt.svelte';
  import CardStage from './CardStage.svelte';
  import { challengeInfo, challengeTypes, methodInfo } from './challenges.ts';
  import { getCardDefinition } from '../content/cards.ts';
  import type { CardId } from '../content/cards.ts';

  let { cardId }: { cardId: CardId } = $props();
  const definition = $derived(getCardDefinition(cardId));
  const category = $derived(definition.origin ? 'pathway' : 'generic');
  const effects = $derived(
    challengeTypes.flatMap((type) => {
      const effect = definition[type];
      if (!effect) return [];
      const methods = 'methods' in effect ? (effect.methods ?? []) : [];
      return [{ type, methods, text: effect.text, ...challengeInfo[type] }];
    }),
  );
</script>

<CardStage>
  <article class="card {category}">
    <div class="cost" aria-label="Cost {definition.cost}">{definition.cost}</div>
    <h4 class="name" data-fit>{definition.name}</h4>
    <div class="art {cardId}" aria-hidden="true"><CardArt id={cardId} /></div>
    <dl class="effects" data-fit>
      {#each effects as effect (effect.type)}
        <div class="effect" style:--tint={effect.tint}>
          <dt title={effect.label}><effect.icon size={24} aria-label={effect.label} /></dt>
          <dd>
            {#each effect.methods as method (method)}
              {@const info = methodInfo[method]}
              {#if info}
                <span class="method" title={info.label}><info.icon size={24} aria-label={info.label} /></span>
              {/if}
            {/each}
            {effect.text}
          </dd>
        </div>
      {/each}
    </dl>
  </article>
</CardStage>

<style>
  .card {
    --frame: #6e5a3c;
    position: relative;
    width: 360px;
    height: 504px;
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-radius: 22px;
    background: linear-gradient(160deg, #2b2320, #14100f);
    border: 4px solid var(--frame);
    box-shadow: inset 0 0 0 6px #0d0a09, inset 0 0 0 8px color-mix(in srgb, var(--frame) 60%, transparent),
      0 20px 48px rgb(0 0 0 / 0.55);
    user-select: none;
  }

  .card.pathway {
    --frame: var(--accent);
  }

  .cost {
    position: absolute;
    top: -20px;
    left: -20px;
    width: 66px;
    height: 66px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    font: 700 34px/1 var(--font-display);
    color: #fff4da;
    background: radial-gradient(circle at 35% 30%, #6b8fd6, #23345e 70%);
    border: 4px solid var(--gold);
    box-shadow: 0 4px 16px rgb(0 0 0 / 0.6);
    text-shadow: 0 2px 4px #000;
  }

  .name {
    flex: none;
    height: 52px;
    margin: 0;
    overflow: hidden;
    display: grid;
    place-content: center;
    white-space: nowrap;
    font-size: 26px;
    letter-spacing: 0.05em;
    background: linear-gradient(90deg, transparent, #3c2f24 15%, #3c2f24 85%, transparent);
    border-block: 2px solid var(--frame);
  }

  .art {
    flex: none;
    height: 128px;
    padding: 4px;
    border: 2px solid #000;
    border-radius: 10px;
    background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--frame) 35%, #1a1418), #0b0809);
  }

  .punch { --frame: #e64931; }
  .revolver { --frame: #edac53; }
  .caution { --frame: #4aa391; }
  .insight { --frame: #9272dd; }

  .effects {
    flex: 1;
    min-height: 0;
    margin: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 25px;
    line-height: 30px;
  }

  .effect {
    display: flex;
    gap: 10px;
    padding: 6px 10px;
    border-left: 4px solid var(--tint);
    background: color-mix(in srgb, var(--tint) 12%, transparent);
  }

  dt {
    flex: none;
    display: flex;
    height: 30px;
    align-items: center;
    color: var(--tint);
  }

  dd {
    margin: 0;
  }

  .method {
    display: inline-block;
    height: 24px;
    margin-right: 6px;
    vertical-align: -4px;
    color: #9fd0ee;
  }
</style>
