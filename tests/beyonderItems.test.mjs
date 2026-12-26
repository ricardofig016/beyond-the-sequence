import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'yaml';
import { potion } from '../src/ui/theme.ts';

const records = new URL('../src/content/beyonder-items/', import.meta.url);
const art = new URL('../src/art/beyonder-items/', import.meta.url);
const withoutWikiArt = ['all_black_eye', 'gift_of_the_land'];

const items = readdirSync(records).map((file) => ({ file, item: parse(readFileSync(new URL(file, records), 'utf8')) }));

test('every Beyonder item is filed under its ID and has no gameplay fields yet', () => {
  assert.ok(items.length > 0);
  for (const { file, item } of items) {
    assert.equal(file, `${item.id}.yaml`);
    assert.deepEqual(item.gameplay, {}, file);
  }
});

test('every Beyonder item has art unless the wiki has none', () => {
  for (const { item } of items) {
    const { potion: recipe } = item.canon;
    const image = recipe ? new URL(potion(recipe.pathway.replaceAll('_', '-'), recipe.targetSequence)) : new URL(`${item.id}.webp`, art);
    assert.equal(existsSync(image), !withoutWikiArt.includes(item.id), item.id);
  }
});

test('every Beyonder item image belongs to a record', () => {
  const ids = items.map(({ item }) => `${item.id}.webp`);
  for (const file of readdirSync(art)) assert.ok(ids.includes(file), file);
});
