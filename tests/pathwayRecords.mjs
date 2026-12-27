import { readdirSync, readFileSync } from 'node:fs';
import { loadPathways } from '../src/content/pathways.ts';

const folder = new URL('../src/content/pathways/', import.meta.url);
export const pathways = loadPathways(Object.fromEntries(readdirSync(folder)
  .map((file) => [file, readFileSync(new URL(file, folder), 'utf8')])));
export const pathway = (id) => pathways.find((candidate) => candidate.id === id);
