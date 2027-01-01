// The icon and tint of each challenge and investigation method, shared by the game card and the labs.
import Drama from '@lucide/svelte/icons/drama';
import Eye from '@lucide/svelte/icons/eye';
import Footprints from '@lucide/svelte/icons/footprints';
import MessageCircleQuestion from '@lucide/svelte/icons/message-circle-question-mark';
import Puzzle from '@lucide/svelte/icons/puzzle';
import Search from '@lucide/svelte/icons/search';
import Sparkles from '@lucide/svelte/icons/sparkles';
import Swords from '@lucide/svelte/icons/swords';
import type { ChallengeType, InvestigationMethod } from '../content/cards.ts';

export const challengeInfo = {
  combat: { label: 'Combat', icon: Swords, tint: '#c95b4a' },
  social: { label: 'Social', icon: Drama, tint: '#d4a74a' },
  investigation: { label: 'Investigation', icon: Search, tint: '#5f9fc9' },
} satisfies Record<ChallengeType, unknown>;

export const challengeTypes = Object.keys(challengeInfo) as ChallengeType[];

/** Icons follow docs/design/rooms/challenge/investigation.md. */
export const methodInfo = {
  deduction: { label: 'Deduction', icon: Puzzle },
  divination: { label: 'Divination', icon: Sparkles },
  infiltration: { label: 'Infiltration', icon: Footprints },
  interrogation: { label: 'Interrogation', icon: MessageCircleQuestion },
  surveillance: { label: 'Surveillance', icon: Eye },
} satisfies Record<InvestigationMethod, unknown>;

export const methodNames = Object.keys(methodInfo) as InvestigationMethod[];
