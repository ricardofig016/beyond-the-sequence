import { parse } from 'yaml';

// Fields used by the item catalog and its current consumers.
export interface BeyonderItem {
  id: string;
  name: string;
  gameplay: Record<string, unknown>;
  canon: {
    types: string[] | null;
    description?: string;
    appearance: { forms?: { name: string; description?: string }[] };
    functions: { name?: string; description: string }[] | null;
    danger: {
      downsides: { description: string }[] | null;
      classifications?: { system: string; grade: number | string | null; code?: string }[];
    };
    mysticalAssociations?: { pathways?: { pathway: string }[] };
    potion?: { pathway: string; targetSequence: number };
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
      const key = `${recipe.pathway}:${recipe.targetSequence}`;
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
