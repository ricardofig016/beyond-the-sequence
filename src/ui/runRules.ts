import { loadRunRules } from '../content/run.ts';
import source from '../content/run.yaml?raw';

export const runRules = loadRunRules(source);
