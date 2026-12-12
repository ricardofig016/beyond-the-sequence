# Social

Win over three opponents. Challenge room.

## Opponents

Each opponent has four public properties from the start of the room:

- Identity: fixed. Sets the reward.
- Personality: fixed. Sets passive behaviour.
- Disposition: dynamic. Starts at 0. Sets attitude toward the player.
- Intention: dynamic. Sets the next action.

## Turn

Five turns. Each turn runs in this order:

1. Personalities: each opponent applies its personality, one at a time, clockwise.
2. Player: plays cards.
3. Intentions: each opponent applies its intention, one at a time, clockwise.

## Disposition

- Scale: -4 to +4, nine values.
- Hostile: -4 to -2.
- Neutral: -1 to +1.
- Friendly: +2 to +4.
- Category changes change the active intention right away.

## Intentions

- Each opponent has one predetermined intention per category.
- Generated at the start of each turn.
- "Another opponent" is chosen at random from the seeded generator.
- Crossing a category switches to the predetermined one. It is not rerolled.
- Hostile:
  - Undermine: decrease another opponent's disposition by 1.
  - Disrupt: reduce the player's Spirituality by 1 for that round. Cannot go below 0.
- Neutral:
  - Object: decrease own disposition by 1.
  - Follow: move own disposition one point toward another opponent's disposition.
- Friendly:
  - Advocate: increase another opponent's disposition by 1.
  - Assist: increase the player's Spirituality by 1 for that round. Can exceed the maximum.

## Identities and rewards

Rewards come from each opponent that ends friendly, at its tier. Values are illustrative.

| Identity     | Reward type        | +2            | +3            | +4            |
| ------------ | ------------------ | ------------- | ------------- | ------------- |
| Patron       | Money              | 30-35         | 40-45         | 50-55         |
| Informant    | General card       | Choose from 2 | Choose from 3 | Choose from 4 |
| Collector    | Item               | Choose from 1 | Choose from 2 | Choose from 3 |
| Physician    | Health recovery    | 5 HP          | 10 HP         | 15 HP         |
| Spiritualist | Stability recovery | 5             | 10            | 15            |

Identity is independent of personality. The same identity may face different personalities across runs.

## Personalities

- Impatient: loses disposition each turn.
- Jealous: loses disposition when another opponent gains it.
- Receptive: the first card targeting them each turn is twice as effective.
- Skeptical: later cards targeting them in the same turn are less effective.
- Conformist: gains disposition when another opponent becomes friendly.
- Contrarian: loses disposition when another opponent becomes friendly.
- Vengeful: harder to persuade after turning hostile.
- Demanding: loses disposition when not targeted during a turn.
- Volatile: disposition changes in either direction are doubled.
- Forgiving: negative disposition drifts toward neutral.

Personalities create opponent interactions without a separate relationship system.

## Outcomes

- All three opponents hostile: run ends immediately.
- All three opponents at +4: challenge ends immediately.
- All three opponents friendly: the player may end the challenge with a button. The room does not end on its own.
- Timer ends after turn 5: challenge ends.
- Challenge end: rewards from each friendly opponent, at its tier.

## Open questions

- Vengeful: how much harder after hostile.
- Order and cascade rules when several personalities trigger.
- Card effects on dispositions. Deferred.
