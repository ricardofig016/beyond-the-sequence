import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { pathways } from '../src/engine/pathways.ts';
import { startRoute } from '../src/engine/route.ts';
import { character, pathwayCharacters, pathwayColors, symbol } from '../src/ui/theme.ts';

test('the roster has all 22 pathways once, filed under their documented archetype', () => {
  assert.deepEqual(pathways.map(({ id }) => id).sort(), Object.keys(pathwayColors).sort());
  for (const { id, archetype } of pathways) {
    const doc = new URL(`../docs/design/pathways/${archetype.toLowerCase()}/${id}.md`, import.meta.url);
    assert.ok(existsSync(doc), `${archetype}/${id}`);
  }
});

test('every pathway has all nine sequences and can start a run', () => {
  for (const { id, sequences } of pathways) {
    assert.deepEqual(Object.keys(sequences), ['1', '2', '3', '4', '5', '6', '7', '8', '9'], id);
    assert.equal(startRoute(id).pathway.id, id);
  }
});

test('pathway art lookups resolve all symbols and defined portraits', () => {
  for (const { id } of pathways) {
    for (const style of ['color', 'line']) {
      assert.ok(existsSync(new URL(symbol(id, style))), `${id} ${style} symbol`);
    }
  }
  for (const id of Object.keys(pathwayCharacters)) {
    assert.ok(existsSync(new URL(character(id))), `${id} portrait`);
  }
});
