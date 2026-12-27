import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'yaml';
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
  const root = new URL('../src/content/cards/', import.meta.url);
  const files = readdirSync(root, { recursive: true }).map((file) => file.replaceAll('\\', '/'));
  for (const cardId of new Set(STARTING_DECK)) {
    const file = files.find((path) => path.split('/').at(-1) === `${cardId}.yaml`);
    assert.ok(file, cardId);
    assert.equal(parse(readFileSync(new URL(file, root), 'utf8')).origin, undefined, cardId);
  }
});
