import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pathways, plannedPathways } from '../src/engine/pathways.ts';
import { conceptMap, enterRoom, nodeStatus, resolveRoom, startRoute } from '../src/engine/route.ts';

test('only the Step 1 pathways can start a route', () => {
  assert.deepEqual(pathways.map(({ id }) => id), ['twilight-giant', 'visionary', 'hermit']);
  for (const pathway of pathways) {
    const run = startRoute(pathway.id);
    assert.equal(run.pathway, pathway);
    assert.equal(run.current, conceptMap);
    assert.deepEqual(run.cleared, ['start']);
    assert.equal(run.sequence, 9);
    assert.equal(run.convergence, 0);
    assert.deepEqual([run.health, run.stability, run.money], [100, 100, 100]);
    assert.deepEqual(run.deck.map(({ id }) => id), [
      'punch-1', 'punch-2', 'revolver-1', 'caution-1', 'caution-2', 'insight-1', 'insight-2',
    ]);
  }
  assert.throws(() => startRoute('unknown'), RangeError);
  assert.throws(() => startRoute('hermit', 11), RangeError);
  for (const { id } of plannedPathways) assert.throws(() => startRoute(id), RangeError);
});

test('only connected rooms open, and clearing unlocks the next room', () => {
  const [left, right] = conceptMap.children;
  const [haven] = left.children;
  const start = startRoute('hermit');
  assert.equal(nodeStatus(start, left), 'available');
  assert.equal(nodeStatus(start, haven), 'unavailable');
  assert.equal(enterRoom(start, haven.id), start);
  assert.equal(resolveRoom(start, left.id, 'clear'), start);

  const active = enterRoom(start, left.id);
  assert.equal(active.phase, 'room');
  assert.equal(enterRoom(active, right.id), active);
  assert.equal(resolveRoom(active, right.id, 'clear'), active);
  assert.equal(resolveRoom(active, left.id, 'rest'), active);

  const map = resolveRoom(active, left.id, 'clear');
  assert.equal(map.phase, 'map');
  assert.equal(map.health, 80);
  assert.equal(nodeStatus(map, conceptMap), 'cleared');
  assert.equal(nodeStatus(map, haven), 'available');
  assert.equal(nodeStatus(map, right), 'unavailable');
  assert.equal(enterRoom(map, right.id), map);
  assert.equal(enterRoom(map, left.id), map);
  assert.deepEqual(start.cleared, ['start']);
});

test('Rest heals once and clearing the final room carries resources into Sequence 8', () => {
  const start = startRoute('visionary', 7);
  const afterCost = resolveRoom(enterRoom(start, 'left'), 'left', 'clear');
  const haven = enterRoom(afterCost, 'haven');
  assert.equal(resolveRoom(haven, 'haven', 'clear'), haven);
  const rested = resolveRoom(haven, 'haven', 'rest');
  assert.equal(rested.health, 90);
  assert.equal(resolveRoom(rested, 'haven', 'rest'), rested);
  assert.equal(enterRoom(rested, 'haven'), rested);
  assert.equal(resolveRoom({ ...haven, health: 99 }, 'haven', 'rest').health, 100);

  const final = enterRoom(rested, 'final');
  assert.equal(final.sequence, 9);
  const advanced = resolveRoom(final, 'final', 'clear');
  assert.deepEqual(advanced, {
    phase: 'advanced', sequence: 8, pathway: start.pathway, convergence: 7, health: 90, stability: 100, money: 100, deck: start.deck,
  });
  assert.equal(enterRoom(advanced, 'final'), advanced);
  assert.equal(resolveRoom(advanced, 'final', 'clear'), advanced);
});

test('the shortcut reaches the same final room without losing Health', () => {
  const start = startRoute('twilight-giant');
  const shortcut = resolveRoom(enterRoom(start, 'right'), 'right', 'clear');
  const advanced = resolveRoom(enterRoom(shortcut, 'final'), 'final', 'clear');
  assert.equal(advanced.sequence, 8);
  assert.equal(advanced.health, 100);
});
