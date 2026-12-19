# Cards and deckbuilding

## Deck

- One persistent, unfiltered deck across all challenge types.
- Generic cards represent ordinary actions and need not be exclusively mundane.
- All pathways start with essentially the same generic deck, then acquire chosen Sequence 9 abilities.
- Native card pools are defined per pathway and sequence; previous sequence cards remain in the deck after advancement.

## Card files

- Each card has one YAML file with a unique filename under `src/content/cards/`. The filename without `.yaml` is the card ID.
- Use `category: generic` for cards in `generic/` and `category: pathway` for cards in a pathway's Sequence folder, such as `pathway/adaptation/fool/9-seer/`. Archetype folders mirror the [pathway design docs](../pathways/overview.md). Pathway and Sequence names follow the [English wiki](https://lordofthemysteries.fandom.com/wiki/Pathways#Chart_of_Standard_Sequences).
- Each pathway card lists its origins in `origin`. Every entry pairs a `pathway` folder name with a numeric `sequence` from 1 to 9. Keep a shared card in one of its origin folders and list all its origins in that file.

## Card effects

- A card may have different effects in different challenge types.
- Cards sit on a spectrum from specialized to versatile, measured by how many challenge types a card works in.
- Specialized cards work in one challenge type and are strong there.
- Versatile cards work in almost all challenge types and are acceptable in each.
- Unusable draws are an intentional cost of specialization, not something to automatically eliminate.
- Some Combat challenges against Beyonders can reward foreign pathway/sequence cards.
- Foreign abilities may threaten Stability; recurring Stability costs when played are a proposed implementation.

## Turns

- Draw an opening hand of five cards at the start of each challenge.
- Draw one card at the start of each turn.
- The hand size limit is 12 cards.
- Keep unplayed cards in hand at the end of the turn.
- Clear the hand at the end of the challenge.
- Reshuffle discard pile when the draw pile is exhausted.
- Spirituality is spent to play cards; replenishment each turn is the baseline.
- No unlimited free cycling. Cards and items may provide additional draws or limited cycling.

## Acquisition and upgrades

- Acquired cards are Sequence cards (from the current sequence card pool) by default.
- Completing challenges may represent potion digestion and offer native cards. Reward cadence is not finalized.
- Choosing an upgrade instead of a new card is a proposed reward structure.
- Prefer repeatable numerical/dynamic upgrades over fixed single alternate card versions.
- Advancement-wide scaling of existing cards and individual mastery are proposed complementary systems; exact implementation deferred.
- Card removal, reward skipping and rarity were identified as valuable deckbuilding features; detailed rules are not finalized.
