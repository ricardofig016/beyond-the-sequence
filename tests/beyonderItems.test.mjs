import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'yaml';
import { loadBeyonderItems } from '../src/content/beyonderItems.ts';
import { pathways, plannedPathways } from '../src/engine/pathways.ts';

const records = new URL('../src/content/beyonder-items/', import.meta.url);
const art = new URL('../src/art/beyonder-items/', import.meta.url);
const withoutWikiArt = ['all_black_eye', 'gift_of_the_land'];

const recordFiles = readdirSync(records, { recursive: true }).filter((file) => file.endsWith('.yaml')).map((file) => file.replaceAll('\\', '/'));
const artFiles = readdirSync(art, { recursive: true }).filter((file) => file.endsWith('.webp')).map((file) => file.replaceAll('\\', '/'));
const sources = Object.fromEntries(recordFiles.map((file) => [file, readFileSync(new URL(file, records), 'utf8')]));
const images = Object.fromEntries(artFiles.map((file) => [file, new URL(file, art).href]));
const catalog = loadBeyonderItems(sources, images);
const items = Object.entries(sources).map(([file, source]) => ({ file, item: parse(source) }));

test('every Beyonder item is filed under its ID and has no gameplay fields yet', () => {
  assert.ok(items.length > 0);
  for (const { file, item } of items) {
    assert.equal(file.split('/').at(-1), `${item.id}.yaml`);
    assert.deepEqual(item.gameplay, {}, file);
  }
});

test('every Beyonder item has art unless the wiki has none', () => {
  for (const item of catalog.items) {
    assert.equal(Boolean(item.image && existsSync(new URL(item.image))), !withoutWikiArt.includes(item.id), item.id);
  }
});

test('every Beyonder item image belongs to a record', () => {
  const expected = new Set(recordFiles.map((file) => file.replace(/\.yaml$/, '.webp')));
  for (const file of artFiles) assert.ok(expected.has(file), file);
});

test('every pathway and sequence resolves a potion item with artwork', () => {
  for (const pathway of [...pathways, ...plannedPathways]) {
    for (let sequence = 0; sequence <= 9; sequence++) {
      const item = catalog.potion(pathway.id, sequence);
      assert.ok(item?.image, `${pathway.id} sequence ${sequence}`);
      assert.equal(item.canon.potion.targetSequence, sequence);
      assert.equal(item.canon.potion.pathway, pathway.id.replaceAll('-', '_'));
      assert.equal(item.name, `${sequence === 0 ? pathway.name : pathway.sequences[sequence]} Potion`);
      assert.ok(item.image.includes(`/potions/${pathway.id}/`));
    }
  }
});
