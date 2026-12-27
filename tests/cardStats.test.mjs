import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DEFAULT_FILTERS, METRICS, baseline, deviation, matchesFilters, readParams, row, summarize, toRecord,
} from '../src/dev/cardStats.ts';

const origin = (pathway, sequence) => ({ pathway, sequence });
const record = (id, card, hasArt = true) => toRecord(id, { name: id, cost: 1, ...card }, `${id}.yaml`, hasArt);
const roster = [
  { id: 'visionary', archetype: 'Control' },
  { id: 'darkness', archetype: 'Control' },
  { id: 'hermit', archetype: 'Mysticism' },
];
const generic = record('punch', { combat: { text: 'Deal 6 damage.' }, social: { text: 'x' } });
const shared = record('shared', { cost: 2, origin: [origin('visionary', 9), origin('visionary', 7), origin('hermit', 8)], investigation: { methods: ['deduction'] } }, false);
const draft = record('draft', { cost: 3, origin: [origin('darkness', 9)], combat: { text: ' TODO ' } });
const cards = [generic, shared, draft];
const ids = (filters) => cards.filter((card) => matchesFilters(card, { ...DEFAULT_FILTERS, ...filters }, roster)).map((card) => card.id);

test('a record notes todo effects and missing art', () => {
  assert.deepEqual([draft.todoEffect, draft.placeholderArt, shared.todoEffect, shared.placeholderArt], [true, false, false, true]);
  assert.deepEqual(shared.methods, ['deduction']);
  assert.deepEqual(shared.challenges, ['investigation']);
});

test('pathway, Sequence and archetype must hold for the same origin', () => {
  assert.deepEqual(ids({}), ['punch', 'shared', 'draft']);
  assert.deepEqual(ids({ pathway: 'generic' }), ['punch']);
  assert.deepEqual(ids({ pathway: 'hermit', seq: '8' }), ['shared']);
  assert.deepEqual(ids({ pathway: 'hermit', seq: '9' }), []);
  assert.deepEqual(ids({ archetype: 'Control' }), ['shared', 'draft']);
  assert.deepEqual(ids({ archetype: 'Mysticism', seq: '9' }), []);
  assert.deepEqual(ids({ seq: 'mvp' }), ['shared', 'draft']);
});

test('card filters combine', () => {
  assert.deepEqual(ids({ q: ' DAMAGE ' }), ['punch']);
  assert.deepEqual(ids({ cost: '2', challenge: 'investigation', method: 'deduction', coverage: '1' }), ['shared']);
  assert.deepEqual(ids({ todo: 'effect' }), ['draft']);
  assert.deepEqual(ids({ todo: 'art' }), ['shared']);
  assert.deepEqual(ids({ challenge: 'combat', coverage: '2' }), ['punch']);
});

test('a card that works in no challenge has a todo effect', () => {
  assert.equal(record('stub', {}).todoEffect, true);
});

test('unknown URL values fall back to the default', () => {
  const query = new URLSearchParams('q=eye&seq=12&cost=1');
  const read = readParams(query, DEFAULT_FILTERS, { seq: ['', '9'], cost: ['', '1'] });
  assert.deepEqual([read.q, read.seq, read.cost, read.method], ['eye', '', '1', '']);
});

test('summaries count each challenge and average cost and versatility', () => {
  const stats = summarize(cards);
  assert.equal(stats.count, 3);
  assert.equal(stats.avgCost, 2);
  assert.equal(stats.versatility, 4 / 3);
  assert.deepEqual(stats.challenges, { combat: 2, social: 1, investigation: 1 });
  assert.deepEqual(stats.coverage, [0, 2, 1, 0]);
  assert.equal(summarize([]).avgCost, null);
  assert.equal(METRICS.combat.value(summarize([])), null);
});

test('a card with several origins counts once in a row and in each of its pools', () => {
  assert.equal(row('v', 'v', {}, cards, cards, ['visionary'], [9, 8, 7]).stats.count, 1);
  for (const sequence of [9, 7]) assert.equal(row('v', 'v', {}, cards, cards, ['visionary'], [sequence]).stats.count, 1);
});

test('a baseline averages the other started rows, counting no match as zero', () => {
  const investigation = [shared];
  const peers = roster.map(({ id }) => row(id, id, {}, investigation, cards, [id], [9]));
  assert.deepEqual(peers.map((peer) => [peer.stats.count, peer.size]), [[1, 1], [0, 1], [0, 0]]);
  assert.equal(baseline(peers, METRICS.cards, 'visionary'), 0);
  assert.equal(baseline(peers, METRICS.cards, 'hermit'), 0.5);
  assert.equal(baseline([peers[0], peers[2]], METRICS.cards, 'visionary'), null);
  assert.equal(METRICS.matching.value(peers[1].stats, peers[1].size), 0);
});

test('only clear differences from the baseline are marked', () => {
  assert.equal(deviation(4, 2, 'count'), 1);
  assert.equal(deviation(1, 0, 'count'), 0);
  assert.equal(deviation(2.5, 2, 'count'), 0);
  assert.equal(deviation(10, 12, 'count'), 0);
  assert.equal(deviation(0.5, 0.3, 'share'), 1);
  assert.equal(deviation(1, 1.5, 'number'), -1);
  assert.equal(deviation(null, 1, 'number'), 0);
  assert.equal(deviation(1, null, 'number'), 0);
});
