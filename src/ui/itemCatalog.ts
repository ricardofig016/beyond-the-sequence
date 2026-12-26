import { loadBeyonderItems } from '../content/beyonderItems.ts';

const records = import.meta.glob<string>('/src/content/beyonder-items/**/*.yaml', { eager: true, query: '?raw', import: 'default' });
const art = import.meta.glob<string>('/src/art/beyonder-items/**/*.webp', { eager: true, import: 'default' });

export const itemCatalog = loadBeyonderItems(
  Object.fromEntries(Object.entries(records).map(([path, source]) => [path.replace('/src/content/beyonder-items/', ''), source])),
  Object.fromEntries(Object.entries(art).map(([path, image]) => [path.replace('/src/art/beyonder-items/', ''), image])),
);
