import { challengeTypes } from '../../../../ui/challenges.ts';
import type { CardModel, ChallengeType } from '../../model.ts';

export const presentOn = (card: CardModel) => challengeTypes.filter((type) => card.challenges[type]);

/** The next challenge the card works in, wrapping, from whatever is shown now. */
export function step(card: CardModel, from: ChallengeType, by: number): ChallengeType {
  const present = presentOn(card);
  if (!present.length) return from;
  const at = present.indexOf(from);
  return present[at < 0 ? (by > 0 ? 0 : present.length - 1) : (at + by + present.length) % present.length];
}
