import { parse } from 'yaml';

// Fields used by the item catalog and its current consumers.
export interface BeyonderItem {
  id: string;
  name: string;
  gameplay: { consumable: boolean };
  canon: {
    types: string[] | null;
    asOf?: { book: string; chapter?: number };
    description?: string;
    grade?: number;
    consumable?: boolean;
    alternativeNames?: string[];
    appearance: { name: string; description: string }[];
    functions: { name?: string; description: string }[] | null;
    downsides: string[] | null;
    pathways: string[];
    potion?: { pathway: string; sequence: number };
    references?: { url?: string }[];
  };
  image?: string;
}

export function loadBeyonderItems(records: Record<string, string>, art: Record<string, string>) {
  const items = Object.entries(records).map(([path, source]) => {
    const item = parse(source) as BeyonderItem;
    return { ...item, path, image: art[path.replace(/\.yaml$/, '.webp')] };
  });
  const byId = new Map<string, BeyonderItem>();
  const byPotion = new Map<string, BeyonderItem>();
  for (const item of items) {
    if (byId.has(item.id)) throw new Error(`Duplicate Beyonder item ID: ${item.id}`);
    byId.set(item.id, item);
    const recipe = item.canon?.potion;
    if (recipe) {
      const key = `${recipe.pathway}:${recipe.sequence}`;
      if (byPotion.has(key)) throw new Error(`Duplicate potion: ${key}`);
      byPotion.set(key, item);
    }
  }
  return {
    items,
    byId,
    potion(pathway: string, sequence: number) {
      return byPotion.get(`${pathway.replaceAll('-', '_')}:${sequence}`);
    },
  };
}
