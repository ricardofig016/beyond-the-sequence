# Beyonder Items

- Equivalent to Slay the Spire relics: persistent passive effects and rule modifications.
- The category includes Beyonder characteristics, Sealed Artifacts, blessings and other supernatural influences.
- Beyonder items need not be physical objects or exclusively beneficial.

## Item files

- Records live under `src/content/beyonder-items/`, one YAML file per item, named after its globally unique `id`. Fields are defined in [beyonder-item.schema.json](../../../src/content/schemas/beyonder-item.schema.json).
- Artwork lives under `src/art/beyonder-items/`, using the same relative path as its record with the `.webp` extension. Items without art on the wiki have no file.
- Organize potion records and artwork in `potions/<pathway>/` using the pathway folder name. The catalog discovers files recursively and looks up potions by their documented pathway and sequence.

## Starting Beyonder characteristic

- Every pathway begins with its Sequence 9 Beyonder characteristic (e.g. "Sequence 9: Seer").
- On potion advancement, it evolves into the next sequence's characteristic (e.g. "Sequence 8: Clown"), with corresponding passive abilities.
- Characteristic effects should reflect pathway and sequence identity.
