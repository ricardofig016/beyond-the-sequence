import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { isPlayable, pathways, plannedPathways } from '../src/engine/pathways.ts';
import { pathwayCharacters, pathwayColors } from '../src/ui/theme.ts';

const roster = [...pathways, ...plannedPathways];

test('the roster has all 22 pathways once, filed under their documented archetype', () => {
  assert.deepEqual(roster.map(({ id }) => id).sort(), Object.keys(pathwayColors).sort());
  for (const { id, archetype } of roster) {
    const doc = new URL(`../docs/design/pathways/${archetype.toLowerCase()}/${id}.md`, import.meta.url);
    assert.ok(existsSync(doc), `${archetype}/${id}`);
  }
});

test('every pathway can be previewed, but only the implemented ones are playable', () => {
  for (const { id, sequences } of roster) {
    assert.deepEqual(Object.keys(sequences), ['1', '2', '3', '4', '5', '6', '7', '8', '9'], id);
    for (const sequence of Object.keys(sequences)) {
      assert.ok(existsSync(new URL(`../src/art/potions/${id}/${sequence}.webp`, import.meta.url)), `${id}/${sequence}`);
    }
  }
  for (const id of Object.keys(pathwayCharacters)) {
    assert.ok(existsSync(new URL(`../src/art/characters/${id}.webp`, import.meta.url)), id);
  }
  assert.deepEqual(roster.filter(isPlayable), [...pathways]);
});
