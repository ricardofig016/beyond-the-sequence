import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { parse } from 'yaml';
import { pathway } from './pathwayRecords.mjs';

const content = new URL('../src/content/', import.meta.url);
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

for (const [schema, folder] of [['card', 'cards'], ['beyonder-item', 'beyonder-items'], ['pathway', 'pathways']]) {
  test(`every file in ${folder} matches the ${schema} schema`, () => {
    const validate = ajv.compile(JSON.parse(readFileSync(new URL(`schemas/${schema}.schema.json`, content), 'utf8')));
    const root = new URL(`${folder}/`, content);
    const files = readdirSync(root, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => relative(fileURLToPath(root), join(entry.parentPath, entry.name)));
    assert.ok(files.length > 0);
    assert.deepEqual(files.filter((file) => !file.endsWith('.yaml')), [], 'the game only loads .yaml files');
    const errors = files.flatMap((file) => {
      const path = file.replaceAll('\\', '/');
      if (validate(parse(readFileSync(new URL(path, root), 'utf8')))) return [];
      return validate.errors.map((error) => `${path}${error.instancePath}: ${error.message} ${JSON.stringify(error.params)}`);
    });
    assert.deepEqual(errors, []);
  });
}

test('run.yaml matches its schema and starts within its maximums', () => {
  const validate = ajv.compile(JSON.parse(readFileSync(new URL('schemas/run.schema.json', content), 'utf8')));
  const rules = parse(readFileSync(new URL('run.yaml', content), 'utf8'));
  assert.ok(validate(rules), ajv.errorsText(validate.errors));
  for (const name of ['Health', 'Stability', 'Spirituality']) assert.ok(rules[`starting${name}`] <= rules[`max${name}`], name);
});

test('every card has a unique ID and names real pathways', () => {
  const root = new URL('cards/', content);
  const ids = new Set();
  for (const file of readdirSync(root, { recursive: true }).filter((file) => file.endsWith('.yaml'))) {
    const path = file.replaceAll('\\', '/');
    const id = path.split('/').at(-1);
    assert.ok(!ids.has(id), `duplicate card ID: ${path}`);
    ids.add(id);
    for (const origin of parse(readFileSync(new URL(path, root), 'utf8')).origin ?? []) {
      assert.ok(pathway(origin.pathway), `${path}: unknown pathway "${origin.pathway}"`);
    }
  }
});
