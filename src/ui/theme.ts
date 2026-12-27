export function symbol(id: string, style: 'color' | 'line') {
  return new URL(`../art/pathways/${id}/symbols/${style}.webp`, import.meta.url).href;
}

export function character(id: string) {
  return new URL(`../art/pathways/${id}/character.webp`, import.meta.url).href;
}
