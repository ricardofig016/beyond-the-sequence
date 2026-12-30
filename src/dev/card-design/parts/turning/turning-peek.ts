import type { CardModel, ChallengeType } from '../../model.ts';
import { step } from '../challenges/challenges-keys.ts';

/**
 * Hover previews a challenge, leaving the selectors restores it, a click pins it.
 * `props` is read on every event so it follows the front's live props.
 */
export function peek(props: () => { card: CardModel; challenge: ChallengeType; onchallenge: (challenge: ChallengeType) => void }) {
  let home: ChallengeType | null = null;
  const remember = () => (home ??= props().challenge);
  const restore = () => {
    if (home) props().onchallenge(home);
    home = null;
  };
  return {
    /** Spread on the element that wraps the selectors. */
    group: {
      onpointerenter: () => void remember(),
      onpointerleave: restore,
      onfocusout: (event: FocusEvent) => {
        if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) restore();
      },
    },
    show(type: ChallengeType) {
      remember();
      props().onchallenge(type);
    },
    pin(event: Event, type: ChallengeType) {
      event.stopPropagation();
      home = type;
      props().onchallenge(type);
    },
    keys(event: KeyboardEvent) {
      const by = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!by) return;
      event.preventDefault();
      const next = step(props().card, props().challenge, by);
      if (home) home = next;
      props().onchallenge(next);
    },
  };
}
