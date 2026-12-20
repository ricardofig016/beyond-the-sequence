# Cards and deckbuilding

## Deck

- One persistent, unfiltered deck across all challenge types.
- Generic cards represent ordinary actions and need not be exclusively mundane.

## Card files

- Each card has one YAML file with a unique filename under `src/content/cards/`. The filename without `.yaml` is the card ID.
- Use `category: generic` for cards in `generic/` and `category: pathway` for cards in a pathway's Sequence folder, such as `pathway/adaptation/fool/9-seer/`. Archetype folders mirror the [pathway design docs](../pathways/overview.md). Pathway and Sequence names follow the [English wiki](https://lordofthemysteries.fandom.com/wiki/Pathways#Chart_of_Standard_Sequences).
- Keep a shared pathway card in one of its origin folders. List all its origins using the corresponding `pathway` folder names.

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
- No unlimited free cycling. Cards and items may provide additional draws or limited cycling.

## Card pools and upgrades

- Native card pools are specific to each pathway and sequence.
- Prefer repeatable numerical/dynamic upgrades over fixed single alternate card versions.
