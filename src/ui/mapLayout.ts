import type { MapNode } from '../engine/route.ts';

export interface PlacedNode {
  readonly node: MapNode;
  readonly depth: number;
  /** Horizontal position from 0 (left) to 1 (right). */
  readonly x: number;
}

export interface MapLayout {
  readonly nodes: readonly PlacedNode[];
  readonly edges: readonly { readonly from: PlacedNode; readonly to: PlacedNode }[];
  readonly depth: number;
}

export function layoutMap(root: MapNode): MapLayout {
  // Longest-path depth keeps a room shared by branches of different lengths above all of them.
  const depths = new Map<string, number>();
  const found = new Map<string, MapNode>();
  const visit = (node: MapNode, depth: number) => {
    if ((depths.get(node.id) ?? -1) >= depth) return;
    depths.set(node.id, depth);
    found.set(node.id, node);
    for (const child of node.children) visit(child, depth + 1);
  };
  visit(root, 0);

  const rows: MapNode[][] = [];
  for (const node of found.values()) (rows[depths.get(node.id)!] ??= []).push(node);

  // A lone room sits between its parents, so a branch continues straight instead of snapping to the centre.
  const placed = new Map<string, PlacedNode>();
  rows.forEach((row, depth) => row.forEach((node, index) => {
    const parents = [...placed.values()].filter((p) => p.node.children.some(({ id }) => id === node.id));
    const x = row.length === 1 && parents.length
      ? parents.reduce((sum, parent) => sum + parent.x, 0) / parents.length
      : (index + 1) / (row.length + 1);
    placed.set(node.id, { node, depth, x });
  }));

  const nodes = [...placed.values()];
  const edges = nodes.flatMap((from) => from.node.children.map((child) => ({ from, to: placed.get(child.id)! })));
  return { nodes, edges, depth: rows.length - 1 };
}
