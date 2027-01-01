<script lang="ts">
  import CardStage from './CardStage.svelte';
  import CardFace from './card/CardFace.svelte';
  import { shownPathway } from './card/pathway.ts';
  import type { CardModel, PathwayRef } from './card/model.ts';
  import { challengeTypes } from './challenges.ts';
  import { pathways } from './pathwayCatalog';
  import { symbol } from './theme.ts';
  import { getCardDefinition } from '../content/cards.ts';
  import type { CardId, ChallengeType } from '../content/cards.ts';
  import type { Pathway } from '../content/pathways.ts';

  interface Props {
    cardId: CardId;
    /** The pathway of the run. */
    run?: Pathway;
    /** The challenge the surrounding set is read as. A new object on each read also resets a card switched on its own. */
    lens?: { challenge: ChallengeType };
  }
  let { cardId, run, lens }: Props = $props();

  const ref = (pathway: Pathway, sequence: keyof Pathway['sequences']): PathwayRef => ({
    id: pathway.id, name: pathway.name, color: pathway.color, sequence, sequenceName: pathway.sequences[sequence],
    symbol: { color: symbol(pathway.id, 'color'), line: symbol(pathway.id, 'line') },
  });

  const card = $derived.by((): CardModel => {
    const definition = getCardDefinition(cardId);
    const origins = (definition.origin ?? []).map((origin) => ref(pathways.find(({ id }) => id === origin.pathway)!, origin.sequence));
    const current = run && ref(run, 9);
    const shown = current ? shownPathway(origins, current) : origins[0];
    const challenges = Object.fromEntries(challengeTypes.flatMap((type) => {
      const effect = definition[type];
      if (!effect) return [];
      return [[type, { text: effect.text ?? '', methods: [...('methods' in effect ? (effect.methods ?? []) : [])] }]];
    }));
    return {
      id: cardId, name: definition.name, cost: definition.cost, baseCost: definition.cost, challenges,
      pathways: shown ? [shown] : [], run: current, art: null, upgraded: false, affordable: true,
      foreign: !!shown && !!current && shown.id !== current.id,
    };
  });
  // Without a lens it opens on the first challenge the card works in. A peek lasts until the lens or the card changes.
  let shown = $derived<ChallengeType>(lens?.challenge ?? challengeTypes.find((type) => card.challenges[type]) ?? 'combat');
</script>

<CardStage>
  <CardFace {card} challenge={shown} onchallenge={(next) => (shown = next)} />
</CardStage>
