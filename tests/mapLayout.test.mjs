import assert from 'node:assert/strict';
import { test } from 'node:test';
import { conceptMap } from '../src/engine/route.ts';
import { layoutMap } from '../src/ui/mapLayout.ts';

test('rooms are placed by their longest path from the start', () => {
  const layout = layoutMap(conceptMap);
  const placed = Object.fromEntries(layout.nodes.map(({ node, depth, x }) => [node.id, [depth, x]]));
  assert.deepEqual(placed, {
    start: [0, 0.5],
    left: [1, 1 / 3],
    right: [1, 2 / 3],
    haven: [2, 1 / 3],
    final: [3, 0.5],
  });
  assert.equal(layout.depth, 3);
  assert.deepEqual(
    layout.edges.map(({ from, to }) => `${from.node.id}>${to.node.id}`).sort(),
    ['haven>final', 'left>haven', 'right>final', 'start>left', 'start>right'],
  );
});

test('a single room is one row with no edges', () => {
  const layout = layoutMap({ id: 'only', name: 'Only', children: [] });
  assert.deepEqual(layout.nodes.map(({ depth, x }) => [depth, x]), [[0, 0.5]]);
  assert.deepEqual(layout.edges, []);
  assert.equal(layout.depth, 0);
});
