# Open questions

This file tracks outstanding design decisions for all design documents.

## Challenges and objectives

- For [Social](rooms/challenge/social.md), decide how much harder Vengeful opponents become after turning hostile and define the order and cascade rules when multiple personalities trigger. Card effects on dispositions are deferred.
- Define sequence objective pool, procedural selection, escalation and final run victory condition; minimal overarching story remains open.
- Balance challenge difficulty across all pathways; validate route diversity and specialization trade-offs.
- Define Ordeal modifiers and rewards, [Safe Haven](rooms/safe/safe-havens.md) action limits, effects and availability, and [shop](rooms/safe/shops.md) inventory and pricing.

## Cards

- Initial native-card count (three proposed) and offer algorithm (randomized offers preferred).
- Native card reward cadence; whether to offer an upgrade instead of a new card.
- Dynamic upgrade formulas, mastery caps, sequence scaling, and treatment of generic/foreign cards.
- Card rarity, removal, skipping, transformation, duplication and persistent modifiers.
- Foreign card eligibility, rewards and exact Stability costs.
- Card pools and build archetypes for each pathway/sequence; breadth of MVP content.

## Progression and survival

- Convergence difficulty modifiers and unlock conditions.
- Challenge count per sequence, advancement transition, final potion handling and final run duration.
- Health/Stability recovery between sequences (explicitly deferred).
- Resource loss/recovery rates and pathway complexity tuning.
- Decide whether challenge completion represents potion digestion.
- Between-run persistence and unlocks.

## Beyonder Items and additional systems

- Characteristic passive abilities and whether they accumulate or evolve.
- Beyonder item acquisition, rarity, stacking, removal/replacement and drawback rules (removal explicitly deferred).
- Trades/sacrifices: available costs, rewards and where offered.
- Materials, crafting economy, consumables and dedicated curses: deferred until core mechanics justify them.
- Specific pathway-dependent Safe Haven activities and whether they require resources.

## Pathways

- [Black Emperor](pathways/control/black-emperor.md) depends on the underlying rules stabilizing.
- Decide whether [Door](pathways/adaptation/door.md) introduces movement and copying mechanics.
- Define [Error](pathways/adaptation/error.md) ownership and effect interactions.
- Determine whether [Death](pathways/mysticism/death.md) summons can participate meaningfully in non-combat challenges. Summoning is deferred from the MVP.
- Design [Hanged Man](pathways/mysticism/hanged-man.md) as an extension of the foreign card system.
- Implement [Justiciar](pathways/control/justiciar.md) once challenge mechanics are established.
- [Paragon](pathways/empowerment/paragon.md) depends on the deferred materials and crafting systems.
- Define the balance between randomness and determinism for [Wheel of Fortune](pathways/adaptation/wheel-of-fortune.md).
- Playtest the [pathway archetypes](pathways/overview.md) to determine whether any should merge or whether another needs representation.

## Missing art

- Abyss, Mother and Paragon have no character in the legacy Fandom wiki's [cropped images](https://lordofthemysteries.fandom.com/wiki/Category:Cropped_Images) used for artwork.

## Implementation priority

- Prove one shared unfiltered deck works across distinct challenge types before expanding pathway/sequence content.
- Do not treat illustrative examples, proposed numbers or deferred mechanics as finalized requirements.
