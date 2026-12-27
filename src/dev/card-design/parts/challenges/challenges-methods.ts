import type { InvestigationMethod } from '../../../../content/cards.ts';

/** What a shared method does on a node. From docs/design/rooms/challenge/investigation.md. */
export const methodEffects: Record<InvestigationMethod, string> = {
  deduction: 'Lowers concealment by 1 on a random orange node and its orange neighbours.',
  divination: 'Lowers a random orange node’s concealment by 2.',
  infiltration: 'Connects a random orange node to a random green node.',
  interrogation: 'Cancels a random orange node’s intention.',
  surveillance: 'Stops a random orange node from gaining an intention next turn.',
};
