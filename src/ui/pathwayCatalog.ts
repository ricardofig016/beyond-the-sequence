import { loadPathways } from '../content/pathways.ts';

export const pathways = loadPathways(
  import.meta.glob<string>('/src/content/pathways/*.yaml', { eager: true, query: '?raw', import: 'default' }),
);
