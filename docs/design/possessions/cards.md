# Cards and deckbuilding

## Deck

- One persistent, unfiltered deck across all challenge types.
- Generic cards represent ordinary actions and need not be exclusively mundane.

## Card files

- Each card has one YAML file with a unique filename under `src/content/cards/`, in any folder. The filename without `.yaml` is the card ID.
- Fields are defined in [card.schema.json](../../../src/content/schemas/card.schema.json).
- Write `todo` as the text of an effect that isn't designed yet.
- Only pathway cards have an `origin`, which lists every pathway and Sequence the card comes from. Use the pathway IDs from the filenames in `src/content/pathways/`. Sequence names follow the [English wiki](https://lordofmysteries.wiki.gg/wiki/Pathways/List_of_Sequence_Names).

Looks and on-card behaviour are in [card design decisions](card-design.md).

## Card effects

- A card may have different effects in different challenge types.
- Specialized cards work in one challenge type and are strong there.
- Versatile cards work in almost all challenge types and are acceptable in each.
- Unusable draws are an intentional cost of specialization, not something to automatically eliminate.

## Turns

- Draw an opening hand of five cards at the start of each challenge.
- Draw one card at the start of each turn.
- The hand size limit is 12 cards.
- Keep unplayed cards in hand at the end of the turn.
- Clear the hand at the end of the challenge.
- Reshuffle discard pile when the draw pile is exhausted.
- No unlimited free cycling. Cards and Beyonder items may provide additional draws or limited cycling.

## Card pools and upgrades

- Native card pools are specific to each pathway and sequence.
- Prefer repeatable numerical/dynamic upgrades over fixed single alternate card versions.
