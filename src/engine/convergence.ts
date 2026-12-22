export const MAX_CONVERGENCE = 10;

export type SequenceNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

// The last sequence of a run, by the lowest Convergence that reaches it.
const runEnds = [[10, 1], [7, 2], [4, 3], [1, 4], [0, 5]] as const;

export function finalSequence(convergence: number): SequenceNumber {
  if (!Number.isInteger(convergence) || convergence < 0 || convergence > MAX_CONVERGENCE) {
    throw new RangeError(`Invalid Convergence: ${convergence}`);
  }
  return runEnds.find(([lowest]) => convergence >= lowest)![1];
}
