import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { loadPathways } from '../src/content/pathways.ts';
import { character, symbol } from '../src/ui/theme.ts';
import { pathways } from './pathwayRecords.mjs';

test('the roster has all 22 pathways, filed under their documented archetype', () => {
  assert.equal(pathways.length, 22);
  for (const { id, archetype } of pathways) {
    const doc = new URL(`../docs/design/pathways/${archetype.toLowerCase()}/${id}.md`, import.meta.url);
    assert.ok(existsSync(doc), `${archetype}/${id}`);
  }
});

test('invalid pathway data is rejected', () => {
  const source = readFileSync(new URL('../src/content/pathways/fool.yaml', import.meta.url), 'utf8');
  assert.throws(() => loadPathways({ 'a.yaml': source.replace('Adaptation', 'Stealth') }), /archetype/);
  assert.throws(() => loadPathways({ 'a.yaml': source.replace(/\s+1: .*/, '') }), /sequences/);
  assert.throws(() => loadPathways({ 'a.yaml': source, 'b.yaml': source }), /order/);
});

test('pathway art lookups resolve all symbols and defined portraits', () => {
  for (const { id, character: portrait } of pathways) {
    for (const style of ['color', 'line']) {
      assert.ok(existsSync(new URL(symbol(id, style))), `${id} ${style} symbol`);
    }
    if (portrait) assert.ok(existsSync(new URL(character(id))), `${id} portrait`);
  }
});
