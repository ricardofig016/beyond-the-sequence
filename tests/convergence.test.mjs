import assert from 'node:assert/strict';
import { test } from 'node:test';
import { finalSequence, MAX_CONVERGENCE } from '../src/engine/convergence.ts';

test('higher Convergence extends the run to higher sequences', () => {
  const ends = Array.from({ length: MAX_CONVERGENCE + 1 }, (_, level) => finalSequence(level));
  assert.deepEqual(ends, [5, 4, 4, 4, 3, 3, 3, 2, 2, 2, 1]);
  for (const level of [-1, 11, 1.5, NaN]) assert.throws(() => finalSequence(level), RangeError);
});
