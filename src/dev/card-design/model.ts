// The contract between the card design lab and the designs in ./designs.
import type { ChallengeType, InvestigationMethod } from '../../content/cards.ts';

export type { ChallengeType, InvestigationMethod };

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
  /** Empty for generic cards. A card may come from several pathways. */
  pathways: PathwayRef[];
  /** Only the challenges the card works in. `methods` is only ever filled for investigation. */
  challenges: Partial<Record<ChallengeType, { text: string; methods: InvestigationMethod[] }>>;
  /** URL of a supplied illustration, or null to use the placeholder drawing. */
  art: string | null;
  upgraded: boolean;
  /** A card from a pathway that is not the player's own. */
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
  /** The player's pathway, for backs that change with it. */
  pathway: PathwayRef | null;
}

export interface StudyProps {
  card: CardModel;
  challenge: ChallengeType;
}

export interface DesignMeta {
  title: string;
  /** `front` and `back` are whole card faces. `study` is a free-form board about one element. */
  kind: 'front' | 'back' | 'study';
  /** One or two sentences on the idea, shown next to the design. */
  note: string;
}
