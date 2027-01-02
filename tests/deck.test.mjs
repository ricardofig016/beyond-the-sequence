import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'yaml';
import { createDeck, startingCards } from '../src/engine/deck.ts';
import { loadRunRules } from '../src/content/run.ts';
import { pathways } from './pathwayRecords.mjs';

const { startingDeck } = loadRunRules(readFileSync(new URL('../src/content/run.yaml', import.meta.url), 'utf8'));

test('each copy of a card gets a unique instance ID', () => {
  assert.deepEqual(createDeck(['punch', 'caution', 'punch']), [
    { id: 'punch-1', cardId: 'punch' },
    { id: 'caution-1', cardId: 'caution' },
    { id: 'punch-2', cardId: 'punch' },
  ]);
  assert.deepEqual(createDeck([]), []);
});

const root = new URL('../src/content/cards/', import.meta.url);
const files = readdirSync(root, { recursive: true }).map((file) => file.replaceAll('\\', '/'));
const findCard = (cardId) => files.find((path) => path.split('/').at(-1) === `${cardId}.yaml`);

test('the shared starting deck uses existing generic cards', () => {
  for (const cardId of new Set(startingDeck)) {
    const file = findCard(cardId);
    assert.ok(file, cardId);
    assert.equal(parse(readFileSync(new URL(file, root), 'utf8')).origin, undefined, cardId);
  }
});

test('every pathway starting card exists', () => {
  for (const pathway of pathways) {
    for (const cardId of startingCards(startingDeck, pathway)) assert.ok(findCard(cardId), `${pathway.id}: ${cardId}`);
  }
});
