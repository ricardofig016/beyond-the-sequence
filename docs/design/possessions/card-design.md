# Card design decisions

Names in bold are designs in the card design lab at `/dev/card-design`. The lab lists each kind from most to least liked, set in [preferences.ts](../../../src/dev/card-design/preferences.ts). None of the lab's designs is in the game yet.

## What a card front needs

Feedback accumulates: a new front meets the whole list, not only the latest notes.

### The card

- One fixed size and layout, scaled as a whole.
- A card is a card. It does not have to mean or imitate anything: a cool rectangle is fine. Do not simulate cloth, books, files or other objects and fit a card into them.
- One atomic thing with craft: texture, layers, overlaps, some asymmetry, shapes beyond plain boxes. Not interface elements arranged and styled to match.
- A border that reads on both dark and light backgrounds.
- A mysticism and Lord of the Mysteries vibe, not detective work. Warm, restrained colour.
- Artwork gets real space. A circular or turning art window is welcome.
- Generous, readable room for the effect text, tinted per challenge without a tall challenge heading.
- Simple is fine, but not plain. Motion is welcome, but not several animations competing.

### What it shows

- One pathway, never all of them. Its colour plays a part in the card beyond the symbol. Generic cards are grey.
- No permanent mark for a card from outside the run: the warning appears on hover or hold.
- The Sequence, with a **Gothic tracery** or **Metal crests** emblem, and a title and pathway symbol with character.
- Spirituality cost as **Violet spirit flame**, no larger than the other cost emblems.
- Challenges through **Wax drops**, **Prayer beads** or **Bone studs**: hover previews, leaving restores, a click pins without playing.
- Investigation methods apart from the text, never as words: **Brass amulets**, **Divining stones** or **Node tokens**, whichever fits.
- A challenge with no text shows its icon struck through, with the stroke across the magnifying glass's handle.
- An upgraded card may take a golden border.

### Not decided

- The pathway banner of **Candlelit grimoire** is liked but not chosen. Show the pathway in other ways too.

## Decided

- In hand, a card shows the effect for the current room (**Peeking without playing**, "Hand").
- The deck view also has one lens that switches every card. It never locks them: each card can still be switched on its own.
- Hovering an investigation method highlights the matching nodes (**Peeking without playing**, "Learning the method marks").
- A card from outside the run's pathway warns with **Fog** while hovered or held (**Foreign pathway**). Chosen for now because it leaves the artwork visible; **Brand** is also genuinely very good.
- All three method looks are loved, and so are **Wax drops**, **Prayer beads** and **Bone studs**. **Bone studs** tints the challenges that are not selected.
- The **Spirit pendulum** is not the Spirituality cost. It may be used for something else.

## Trying

- Which pathway a card shows: the run's pathway if the card belongs to it, otherwise the card's pathway whose colour contrasts most with the run's.
- Tinting the **Violet spirit flame** with the pathway colour (**Pathway spirit flame**).
- A warning that fuses **Brand** and **Fog**. **Recoil** is rejected.

## Deferred

- A "details" view on card rewards with every effect open, as in "Reward: everything open". It is not the default.

## Open

- Whether card backs may show the pathway (**Pathway emblem**).

## Verdicts

### Fronts

- **Candlelit grimoire**: the favourite, despite the book idea. Great: the amulets and their arrangement, the stained paper with the six-pointed star, the pathway banner, the colours, the vibe. The flame is preferred without the candle.
- **Case file**: superb, but its detective theme does not fit. Keep it.
- **Torn leaf**: the challenge selection is excellent. The rest is fine.
- **Reliquary**: the one to use if the card should be simple.
- **Arcanum**: really good, but plain next to the others.
- **Burnt offering**: the card is good, with a great spirituality flame. The burnt corner looks bad and adds nothing.
- **Crimson star**: cool animation; not a favourite.
- **Prayer drum**: great selector, flip and pathway. The shape is disliked.
- **Astrolabe**: flipping through challenges feels great. Disliked: the shape, the plain pathway symbol and title.
- **Card of Blasphemy**: cool, simple idea; too simple, with too much animation.
- **Leaded window**: the right amount of fun, but loses its charm with a single colour.
- **Ribbon and pendulum**: the ribbon and pendulum pair looks amazing; the rest of the card does not work.
- **Altar cloth**: nice idea that does not work as a card.
- **Spirit board**: ugly, but the turning artwork is impressive.
- **Grimoire**: disliked, apart from the flip and the pathway.
- **Keyhole**, **Mirror shard**, **Folio**: bad. Keyhole's methods kept apart from the text led to the amulets.

### Backs

- **Roselle's engraving**: perfect.
- **Crimson moon over Backlund**: amazing, though visibly SVG.
- **Pathway emblem**: looks amazing; see Open.
- **Grade 0 file**: looks great, with the same theme problem as **Case file**.
- No new backs until the front is decided.

### Sequence tiers

- **Gothic tracery** and **Metal crests** have the wanted simplicity and organisation: one drawing per canon tier, Low (9 and 8), Mid (7 to 5), Saint (4 and 3), Angel (2 and 1). Rejected: sets built around one object or story, and anything more detailed. Their gold does not fit; other colours are being tried.
