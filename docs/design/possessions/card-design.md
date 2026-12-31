# Card design decisions

Names in bold are designs in the card design lab at `/dev/card-design`. The lab lists each kind from most to least liked, set in [preferences.ts](../../../src/dev/card-design/preferences.ts). None of the lab's designs is in the game yet.

## Decided

- Cards have one fixed size and layout, and scale as a whole.
- The theme is mysticism, not detective work.
- A card never displays all its pathways. It shows one pathway and colour. Some cards belong to many pathways, and several colours at once are too busy for the game.
- Generic cards are grey, and the current treatment is great.
- Challenge selection is **Wax drops** or **Prayer beads**: hover previews, leaving restores, a click pins without playing.
- Investigation methods are **Brass amulets**, hung apart from the text as on **Candlelit grimoire**.
- In hand, a card shows the effect for the current room (**Peeking without playing**, "Hand").
- The deck view also has one lens that switches every card. It never locks them: each card can still be switched on its own.
- A challenge with no text shows its icon struck through, with the stroke across the magnifying glass's handle.
- Hovering an investigation method highlights the matching nodes (**Peeking without playing**, "Learning the method marks").
- The **Spirit pendulum** is not the Spirituality cost. It may be used for something else.

## Trying

- Which pathway a card shows: the run's pathway if the card belongs to it, otherwise the card's pathway whose colour contrasts most with the run's. A card from outside the run's pathway must be obvious to the player.
- The outside-run warning is an effect while the card is hovered or held, which may be enough on its own. This is simpler than the permanent marks in **One pathway per card**.
- Spirituality cost: **Ritual flame**, **Spirit flame** (also in violet) or **Cogitation**.

## Deferred

- A "details" view on card rewards with every effect open, as in "Reward: everything open". It is not the default.

## Open

- Whether card backs may show the pathway (**Pathway emblem**).

## Taste

- Liked: one object with layers, texture and asymmetry; a border that reads on both dark and light backgrounds; restrained colour.
- Disliked: the grimoire or book as a card's concept. It does not fit Lord of the Mysteries or work as a card.
- Card shapes: none loved yet except **Case file**. **Torn leaf** is the pick if forced.
- The lab should show designs, not describe them: no explanatory text.

### Fronts

- **Candlelit grimoire**: the favourite so far, despite the book idea. Great: the **Brass amulets** and their arrangement, the stained paper with the six-pointed star, the pathway banner, the colours, the vibe. The flame is preferred without the candle.
- **Case file**: superb, but its detective theme does not fit. Keep it.
- **Torn leaf**: the challenge selection is excellent. The rest is fine.
- **Reliquary**: the one to use if the card should be simple.
- **Arcanum**: really good, but plain next to the others.
- **Prayer drum**: the challenge selection is as good as **Torn leaf**'s; the flipping animation and pathway are good. The shape is disliked.
- **Astrolabe**: flipping through challenges feels great. Disliked: the shape, the plain pathway symbol and title.
- **Leaded window**: the right amount of fun, but loses its charm with a single colour.
- **Ribbon and pendulum**: the ribbon and pendulum pair looks amazing; the rest of the card does not work.
- **Spirit board**: ugly, but the turning artwork is impressive and the selector and methods are nice.
- **Grimoire**: disliked, apart from the flip and the pathway.
- **Keyhole**, **Mirror shard**, **Folio**: bad. Keyhole's investigation methods kept apart from the text led to the amulets.

### Backs

- **Roselle's engraving**: perfect.
- **Crimson moon over Backlund**: amazing, though visibly SVG.
- **Pathway emblem**: looks amazing; see Open.
- **Grade 0 file**: looks great, with the same theme problem as **Case file**.
- No new backs until the front is decided.

### Spirituality cost

- All emblems are nice. Only **Ritual flame**, **Spirit flame** and **Cogitation** are being considered.

### Sequence tiers

- Wanted: **Metal crests**' simplicity and organisation, drawn to fit the vibe of Lord of the Mysteries and mysticism. One drawing per canon tier: Low (9 and 8), Mid (7 to 5), Saint (4 and 3), Angel (2 and 1).
- Rejected: sets built around one object or story, and anything more detailed than **Metal crests**.
