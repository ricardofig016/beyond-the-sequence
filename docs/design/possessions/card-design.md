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
- The pathway and Sequence as a **Gothic tracery** emblem in **Ascension, muted**, and a title with character.
- Spirituality cost as **Pathway spirit flame**, always in the run's pathway colour, even on a card that shows another pathway. No larger than the other cost emblems.
- Challenges through **Wax drops** or **Prayer beads**: hover previews, leaving restores, a click pins without playing.
- Investigation methods apart from the text, never as words: **Brass amulets**, **Divining stones** or **Node tokens**, whichever fits.
- A challenge with no text shows its icon struck through, with the stroke across the magnifying glass's handle.
- An upgraded card may take a golden border.

### Not decided

- The pathway banner of **Candlelit grimoire** is liked but not chosen. Show the pathway in other ways too.

## Decided

- Closed: the Spirituality cost is **Pathway spirit flame**, the Sequence emblem is **Gothic tracery** in **Ascension, muted**, and the outside-run warning is **Fogbrand**.
- Changing challenge plays a transition on the card. That is the only motion wanted on a front: no looping ambient animation.
- **Aureole gilded** is the favourite card front: **Aureole** with some of **Roselle's engraving**'s gold, so the pathway colour does not overwhelm it. Its border is closed: the two notched gold lines of **Aureole back** around a band of the pathway colour. A shaded band, a flat one, six textured ones and the back's braided strip were all rejected. The studies show this card.
- **Aureole back** is nearly perfect: **Roselle's engraving** in the pathway colour, with a large pathway symbol in the middle and Aureole's star in the corners.
- Peeking at another challenge is by pointing at its drop. Scrolling or right-clicking, turning a corner and unfolding slips beside the card are dropped.
- In hand, a card shows the effect for the current room (**Peeking without playing**, "Hand").
- The deck view also has one lens that switches every card. It never locks them: each card can still be switched on its own.
- Hovering an investigation method highlights the matching nodes (**Peeking without playing**, "Learning the method marks").
- A card from outside the run's pathway warns with **Fogbrand** while hovered or held (**Foreign pathway**): fog and the **Brand** stamp, without the shake. **Fog** and **Brand** stay for comparison.
- All three method looks are loved, and so are **Wax drops** and **Prayer beads**. **Bone studs** is rejected.
- The **Spirit pendulum** is not the Spirituality cost. It may be used for something else.

## Trying

- Which pathway a card shows: the run's pathway if the card belongs to it, otherwise the card's pathway whose colour contrasts most with the run's.

## Deferred

- A "details" view on card rewards with every effect open, as in "Reward: everything open". It is not the default.

## Open

- Whether card backs may show the pathway (**Pathway emblem**).

## Verdicts

### Fronts

- **Aureole**: incredible. Worry: it must work with ordinary rectangular artwork, not only transparent cutouts, and it needs a little more text space. Tested: **Aureole** already takes opaque art, cropped to fill the window, with the lower half fading to dark, so the subject sits high. **Aureole framed** keeps the art inside the ring instead.
- **Candlelit grimoire**: second, despite the book idea. Great: the amulets and their arrangement, the stained paper with the six-pointed star, the pathway banner, the colours, the vibe. The flame is preferred without the candle.
- **Case file**: superb, but its detective theme does not fit. Keep it.
- **Torn leaf**: the challenge selection is excellent. The rest is fine.
- **Reliquary**: liked for its pathway position, shape and texture. Too simple; its title and text box are disliked.
- **Arcanum**: really good, but plain next to the others.
- **Ritual filigree**: nice patterns and pathway placement; needs more text space.
- **Strata**: good, but not quite the vibe. Wants **Divining stones** and **Prayer beads**.
- **Inlay**: disliked.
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

- **Gothic tracery** and **Metal crests** have the wanted simplicity and organisation: one drawing per canon tier, Low (9 and 8), Mid (7 to 5), Saint (4 and 3), Angel (2 and 1). Rejected: sets built around one object or story, and anything more detailed. Sequence 1 wears a halo, not a crown. **Gothic tracery** in **Ascension, muted** is chosen. Plain **Ascension** is too high-key and shiny at the stronger Sequences.
