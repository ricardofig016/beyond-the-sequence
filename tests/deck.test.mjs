import assert from 'node:assert/strict';
import { test } from 'vitest';
import { createDeck, startingCards } from '../src/engine/deck.ts';
import { getCardDefinition } from '../src/content/cards.ts';
import { runRules } from '../src/content/run.ts';
import { pathways } from '../src/ui/pathwayCatalog.ts';

const { startingDeck } = runRules;

test('each copy of a card gets a unique instance ID', () => {
  assert.deepEqual(createDeck(['punch', 'caution', 'punch']), [
    { id: 'punch-1', cardId: 'punch' },
    { id: 'caution-1', cardId: 'caution' },
    { id: 'punch-2', cardId: 'punch' },
  ]);
  assert.deepEqual(createDeck([]), []);
});

test('the shared starting deck uses existing generic cards', () => {
  for (const cardId of new Set(startingDeck)) assert.equal(getCardDefinition(cardId).origin, undefined, cardId);
});

test('every pathway starting card exists', () => {
  for (const pathway of pathways) {
    for (const cardId of startingCards(startingDeck, pathway)) assert.doesNotThrow(() => getCardDefinition(cardId), `${pathway.id}: ${cardId}`);
  }
});
