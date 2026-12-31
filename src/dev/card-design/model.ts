// The contract between the card design lab and the designs in ./designs.
import type { ChallengeType, InvestigationMethod } from '../../content/cards.ts';

export type { ChallengeType, InvestigationMethod };
import type { Metal } from './parts/metals.ts';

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
  /** The pathway of the run. The lab sets it. */
  run?: PathwayRef;
  /** Every pathway the card comes from. Fronts draw `pathways`, not this. */
  origins?: PathwayRef[];
  /** Only the challenges the card works in. `methods` is only ever filled for investigation. */
  challenges: Partial<Record<ChallengeType, { text: string; methods: InvestigationMethod[] }>>;
  /** URL of a supplied illustration, or null to use the placeholder drawing. */
  art: string | null;
  upgraded: boolean;
  /** A card from outside the run's pathway. The lab derives it. */
  foreign: boolean;
  affordable: boolean;
}

export interface FrontProps {
  card: CardModel;
  /** The room the player is looking at. The card may not work in it. */
  challenge: ChallengeType;
  /** Lets the card offer a way to peek at its other challenges. */
  onchallenge: (challenge: ChallengeType) => void;
}

export interface BackProps {
  /** The pathway of the run, for backs that change with it. */
  pathway: PathwayRef | null;
}

export interface CostProps {
  card: CardModel;
  /** Width in px. */
  size: number;
}

export interface SelectorProps {
  card: CardModel;
  challenge: ChallengeType;
  onchallenge: (challenge: ChallengeType) => void;
}

export interface MethodProps {
  method: InvestigationMethod;
}

export interface TierProps {
  /** Colourway, see parts/metals.ts. */
  metal?: Metal;
  /** `pathway.sequence`, 9 down to 1, is the level to draw. */
  pathway: PathwayRef;
  /** Width in px. */
  size: number;
}

export interface StudyProps {
  card: CardModel;
  challenge: ChallengeType;
  /** The pathway of the run. */
  run: PathwayRef;
}

/** Lab sidebar groups a study reacts to. */
export type Control = 'room' | 'card' | 'run';

export interface DesignMeta {
  title: string;
  /** `front` and `back` are whole card faces, `study` a free-form board, the rest single card elements. */
  kind: 'front' | 'back' | 'selector' | 'method' | 'cost' | 'tier' | 'study';
  /** Studies only: the sidebar groups that change what the study shows. */
  uses?: Control[];
}
