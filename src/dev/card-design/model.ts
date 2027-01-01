// The contract between the card design lab and the designs in ./designs.
import type { ChallengeType, InvestigationMethod } from '../../content/cards.ts';

import type { CardModel, PathwayRef } from '../../ui/card/model.ts';

export type { CardModel, ChallengeType, InvestigationMethod, PathwayRef };
import type { Metal } from './parts/metals.ts';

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

export interface LensProps {
  /** The challenge the whole set of cards is read as. */
  value: ChallengeType;
  onread: (challenge: ChallengeType) => void;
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
  /** The folder a front is filed under in the lab. */
  group?: string;
  /** Costs only: also show the design in every pathway's colour. */
  everyPathway?: boolean;
  /** `front` and `back` are whole card faces, `study` a free-form board, the rest single card elements. */
  kind: 'front' | 'back' | 'selector' | 'lens' | 'method' | 'cost' | 'tier' | 'study';
  /** Studies only: the sidebar groups that change what the study shows. */
  uses?: Control[];
}
