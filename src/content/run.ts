import { parse } from 'yaml';
import type { CardId } from './cards';

export interface RunRules {
  readonly startingHealth: number;
  readonly maxHealth: number;
  readonly startingStability: number;
  readonly maxStability: number;
  readonly startingSpirituality: number;
  readonly maxSpirituality: number;
  readonly startingMoney: number;
  readonly startingDeck: readonly CardId[];
  readonly restHealing: number;
}

/** Takes the file's contents, so that Vite and Node tests can share it. */
export const loadRunRules = (source: string) => parse(source) as RunRules;
