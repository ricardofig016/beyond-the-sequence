import assert from 'node:assert/strict';
import { test } from 'node:test';
import { conceptMap, enterRoom, nodeStatus, resolveRoom, startRoute } from '../src/engine/route.ts';
import { pathway, pathways } from './pathwayRecords.mjs';

test('every pathway starts a route with the same resources and its starting deck', () => {
  for (const chosen of pathways) {
    const run = startRoute(chosen);
    assert.equal(run.pathway, chosen);
    assert.equal(run.current, conceptMap);
    assert.deepEqual(run.cleared, ['start']);
    assert.equal(run.sequence, 9);
    assert.equal(run.convergence, 0);
    assert.deepEqual([run.health, run.stability, run.money], [100, 100, 100]);
    assert.deepEqual(run.deck.map(({ id }) => id), [
      'punch-1', 'punch-2', 'revolver-1', 'caution-1', 'caution-2', 'insight-1', 'insight-2',
      ...(chosen.id === 'visionary' ? ['enhanced-vision-1', 'enhanced-vision-2'] : []),
    ]);
  }
  assert.throws(() => startRoute(pathway('hermit'), 11), RangeError);
});

test('only connected rooms open, and clearing unlocks the next room', () => {
  const [left, right] = conceptMap.children;
  const [haven] = left.children;
  const start = startRoute(pathway('hermit'));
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
  const start = startRoute(pathway('visionary'), 7);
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
    phase: 'advanced', sequence: 8, pathway: start.pathway, convergence: 7, health: 90, stability: 100, money: 100, floor: 4, deck: start.deck,
  });
  assert.equal(enterRoom(advanced, 'final'), advanced);
  assert.equal(resolveRoom(advanced, 'final', 'clear'), advanced);
});

test('the shortcut reaches the same final room without losing Health', () => {
  const start = startRoute(pathway('twilight-giant'));
  const shortcut = resolveRoom(enterRoom(start, 'right'), 'right', 'clear');
  const advanced = resolveRoom(enterRoom(shortcut, 'final'), 'final', 'clear');
  assert.equal(advanced.sequence, 8);
  assert.equal(advanced.health, 100);
});

test('the floor goes up only when a room is resolved, through to Sequence 8', () => {
  const start = startRoute(pathway('hermit'));
  assert.equal(start.floor, 1);
  const room = enterRoom(start, 'right');
  assert.equal(room.floor, 1);
  assert.equal(resolveRoom(room, 'right', 'rest').floor, 1);
  const map = resolveRoom(room, 'right', 'clear');
  assert.equal(map.floor, 2);
  const advanced = resolveRoom(enterRoom(map, 'final'), 'final', 'clear');
  assert.equal(advanced.phase, 'advanced');
  assert.equal(advanced.floor, 3);
});
