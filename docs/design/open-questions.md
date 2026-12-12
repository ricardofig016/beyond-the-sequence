# Open questions

This file tracks outstanding design decisions for all design documents.

## Encounters and objectives

- Settle the final encounter lineup, including whether to keep Investigation and Ritual separate or combine them into Mysticism, and whether to retain Exploration.
- Define concrete non-combat mechanics, turn state, opposition, victory/failure rules and reward distributions, including reward identities for [Investigation](rooms/challenge/investigation.md) and [Ritual](rooms/challenge/ritual.md).
- Choose the third MVP challenge room alongside Combat and Social. Decide whether [Acting](rooms/challenge/acting.md) is a dedicated room, an objective, or a reward within other rooms.
- For [Social](rooms/challenge/social.md), decide how much harder Vengeful opponents become after turning hostile and define the order and cascade rules when multiple personalities trigger. Card effects on dispositions are deferred.
- Define sequence objective pool, procedural selection, escalation and final run victory condition; minimal overarching story remains open.
- Balance encounter difficulty across all pathways; validate route diversity and specialization trade-offs.
- Define Ordeal modifiers and rewards, [Safe Haven](rooms/safe/safe-havens.md) action limits, effects and availability, and [shop](rooms/safe/shops.md) inventory and pricing.

## Cards

- Exact shared starting deck; initial native-card count and offer algorithm; final general-card terminology.
- Native card reward cadence across all encounters versus Acting-specific rewards; upgrade-versus-acquisition choice.
- Dynamic upgrade formulas, mastery caps, sequence scaling, and treatment of general/foreign cards.
- Hand size, Spirituality refresh, draw/cycle/retention rules and other card-engine parameters.
- Card rarity, removal, skipping, transformation, duplication and persistent modifiers.
- Foreign card eligibility, rewards and exact Stability costs.
- Card pools and build archetypes for each pathway/sequence; breadth of MVP content.

## Progression and survival

- Convergence thresholds, difficulty modifiers, unlock conditions, and maximum playable sequences per tier.
- Sequence length, encounter count, advancement transition, final potion handling and run duration.
- Health/Stability recovery between sequences (explicitly deferred).
- Starting/max resource values, loss/recovery rates and pathway complexity tuning.
- Between-run persistence and unlocks.

## Items and additional systems

- Characteristic passive abilities and whether they accumulate or evolve.
- Item acquisition, rarity, stacking, removal/replacement and drawback rules (removal explicitly deferred).
- Trades/sacrifices: available costs, rewards and where offered.
- Materials, crafting economy, consumables and dedicated curses: deferred until core mechanics justify them.
- Specific pathway-dependent Safe Haven activities and whether they require resources.

## Pathways

- [Black Emperor](pathways/control/black-emperor.md) depends on the underlying rules stabilizing.
- Decide whether [Door](pathways/adaptation/door.md) introduces movement and copying mechanics.
- Define [Error](pathways/adaptation/error.md) ownership and effect interactions.
- Determine whether [Death](pathways/mysticism/death.md) summons can participate meaningfully in non-combat encounters. Summoning is deferred from the MVP.
- Design [Hanged Man](pathways/mysticism/hanged-man.md) as an extension of the foreign card system.
- Implement [Justiciar](pathways/control/justiciar.md) once encounter mechanics are established.
- [Paragon](pathways/empowerment/paragon.md) depends on the deferred materials and crafting systems.
- Define the balance between randomness and determinism for [Wheel of Fortune](pathways/adaptation/wheel-of-fortune.md).
- Playtest the [pathway archetypes](pathways/overview.md) to determine whether any should merge or whether another needs representation.

## Implementation priority

- Prove one shared unfiltered deck works across genuinely distinct strategic encounter systems before expanding pathway/sequence content.
- Do not treat illustrative examples, proposed numbers or deferred mechanics as finalized requirements.
