import { methodInfo, methodNames } from '../../../../ui/challenges.ts';
import type { InvestigationMethod } from '../../model.ts';

export interface Term {
  word: string;
  match: RegExp;
  explain: string;
  /** Whether docs/design defines it, or the wording here is a suggestion. */
  source: 'docs' | 'idea';
}

export const terms: Term[] = [
  { word: 'Block', match: /\bblock\b/i, source: 'idea', explain: 'Protection against damage. The docs say "protection" and set no rules for it yet.' },
  { word: 'Disposition', match: /\bdisposition\b/i, source: 'docs', explain: 'From -4 to +4. Hostile up to -2, friendly from +2.' },
  { word: 'Intention', match: /\bintentions?\b/i, source: 'docs', explain: 'The action an opponent or node will take next.' },
  { word: 'Pressure', match: /\bpressure\b/i, source: 'docs', explain: 'Rises with turns. More orange nodes receive intentions.' },
  { word: 'Orange node', match: /\borange node\b/i, source: 'docs', explain: 'Not yours, but next to one of your nodes.' },
  { word: 'Stability', match: /\bstability\b/i, source: 'docs', explain: 'Mental and supernatural survival. At zero the run ends.' },
  { word: 'Exhaust', match: /\bexhaust\b/i, source: 'idea', explain: 'Gone until the challenge ends. Not in the docs.' },
];

/** What each method does when the card and the node share it. */
export const methodEffects: Record<InvestigationMethod, string> = {
  deduction: 'A random orange node and its orange neighbours lose 1 concealment.',
  divination: 'A random orange node loses 2 concealment.',
  infiltration: 'Connect a random orange node to a random green node.',
  interrogation: "Cancel a random orange node's intention.",
  surveillance: 'A random orange node gets no intention next turn.',
};

export const methodTerms = methodNames.map((method) => ({ method, word: methodInfo[method].label, explain: methodEffects[method] }));

/** Card text split so numbers and keywords can be styled. `bonus` changes the first number. */
export function tokens(text: string, bonus = 0) {
  let changed = false;
  return text.split(/(\d+|\borange node\b|\bblock\b|\bdisposition\b|\bintentions?\b|\bpressure\b|\bstability\b|\bexhaust\b)/i).map((part) => {
    if (/^\d+$/.test(part) && bonus && !changed) {
      changed = true;
      return { text: String(Math.max(0, Number(part) + bonus)), change: bonus > 0 ? 'up' : 'down', term: undefined };
    }
    return { text: part, change: undefined, term: terms.find((term) => term.match.test(part)) };
  });
}
