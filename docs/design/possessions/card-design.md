# Card design decisions

Names in bold are designs in the card design lab at `/dev/card-design`. The lab lists each kind from most to least liked, set in [preferences.ts](../../../src/dev/card-design/preferences.ts). None of the lab's designs is in the game yet.

## Decided

- Cards have one fixed size and layout, and scale as a whole.
- The theme is mysticism, not detective work.
- A card never displays all its pathways. It shows one pathway and colour. Some cards belong to many pathways, and several colours at once are too busy for the game.
- Generic cards are grey, and the current treatment is great.
- In hand, a card shows the effect for the current room (**Peeking without playing**, "Hand").
- Everywhere else, pointing at a wax drop previews a challenge and clicking pins it (**Peeking without playing**, "A. Point at a wax drop").
- The deck view also has one lens that switches every card. It complements the wax drops and does not replace them.
  - Reading to confirm: the lens sets what every card shows, a drop overrides one card, and leaving it returns to the lens.
- Hovering an investigation method highlights the matching nodes (**Peeking without playing**, "Learning the method marks").
- The **Spirit pendulum** is not the Spirituality cost. It may be used for something else.

## Trying

- Which pathway a card shows: the run's pathway if the card belongs to it, otherwise the card's pathway whose colour contrasts most with the run's. A card from outside the run's pathway must be obvious to the player. Tested in **One pathway per card**, which compares ways to mark it: **Unclosed circle**, **Tied-on charm** and **Sewn in**.

## Deferred

- A "details" view on card rewards with every effect open, as in "Reward: everything open". It is not the default.

## Open

- Whether card backs may show the pathway (**Pathway emblem**).

## Taste

- Liked: one object with layers, texture and asymmetry; a border that reads on both dark and light backgrounds; restrained colour.
- Card shapes: none loved yet except **Case file**. **Torn leaf** is the pick if forced.

### Fronts

- **Case file**: the best card by far, but its detective theme does not fit. Keep it.
- **Torn leaf**: the challenge selection is excellent, including the empty-challenge mark. The rest is fine.
- **Reliquary**: the one to use if the card should be simple.
- **Arcanum**: really good, but plain next to the others.
- **Astrolabe**: flipping through challenges feels great. Disliked: the shape, the small text space, the plain pathway symbol and title.
- **Leaded window**: the right amount of fun, but loses its charm with a single colour.
- **Ribbon and pendulum**: the ribbon and pendulum pair looks amazing; the rest of the card does not work.
- **Keyhole**, **Mirror shard**, **Folio**: bad. Keyhole's investigation methods kept apart from the text are worth exploring.

### Backs

- **Roselle's engraving**: perfect.
- **Crimson moon over Backlund**: amazing, though visibly SVG.
- **Pathway emblem**: looks amazing; see Open.
- **Grade 0 file**: looks great, with the same theme problem as **Case file**.
- No new backs until the front is decided.

### Spirituality cost

- Liked: **Ritual flame**, **Cogitation**. Not liked: **Spirit Vision**, **Spirit Body Threads**, **Wall of spirituality**, **Ether Body aura**.

### Sequence tiers

- The four tiers (low, mid, Saint, Angel) and their arrangement are great. The current drawings do not fit the vibe. Their level of detail, simple but unique, is right.
