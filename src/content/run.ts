import { parse } from 'yaml';
import type { CardId } from './cards';
import source from './run.yaml?raw';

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

export const runRules = parse(source) as RunRules;
