// What a card face draws.
import type { ChallengeType, InvestigationMethod } from '../../content/cards.ts';

export interface PathwayRef {
  id: string;
  name: string;
  /** Hex colour from the pathway's YAML. */
  color: string;
  sequence: number;
  sequenceName: string;
  /** URLs of the pathway symbol, full colour and line art. */
  symbol: { color: string; line: string };
}

export interface CardModel {
  id: string;
  name: string;
  cost: number;
  /** The printed cost. `cost` differs when something changed it this turn. */
  baseCost: number;
  /** The pathway to draw: empty for generic cards, otherwise exactly one by the time a front gets it. */
  pathways: PathwayRef[];
  /** The pathway of the run. */
  run?: PathwayRef;
  /** Every pathway the card comes from. Fronts draw `pathways`, not this. */
  origins?: PathwayRef[];
  /** Only the challenges the card works in. `methods` is only ever filled for investigation. */
  challenges: Partial<Record<ChallengeType, { text: string; methods: InvestigationMethod[] }>>;
  /** URL of a supplied illustration, or null to use the card's drawing. */
  art: string | null;
  upgraded: boolean;
  /** A card from outside the run's pathway. */
  foreign: boolean;
  affordable: boolean;
}
