import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { createDeck, STARTING_DECK } from '../src/engine/deck.ts';

test('each copy of a card gets a unique instance ID', () => {
  assert.deepEqual(createDeck(['punch', 'caution', 'punch']), [
    { id: 'punch-1', cardId: 'punch' },
    { id: 'caution-1', cardId: 'caution' },
    { id: 'punch-2', cardId: 'punch' },
  ]);
  assert.deepEqual(createDeck([]), []);
});

test('the starting deck uses existing generic cards', () => {
  assert.equal(STARTING_DECK.length, 7);
  for (const cardId of new Set(STARTING_DECK)) {
    assert.ok(existsSync(new URL(`../src/content/cards/generic/${cardId}.yaml`, import.meta.url)), cardId);
  }
});
