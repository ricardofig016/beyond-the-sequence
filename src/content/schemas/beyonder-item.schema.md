# Beyonder Item

- [Beyonder Item](#beyonder-item)
  - [Gameplay](#gameplay)
  - [Canon](#canon)
    - [Material composition](#material-composition)
      - [Composition](#composition)
      - [Constituent](#constituent)
      - [PowerSource](#powersource)
    - [Formation](#formation)
      - [Origin](#origin)
    - [Physical appearance](#physical-appearance)
      - [Appearance](#appearance)
      - [PhysicalForm](#physicalform)
    - [Functions](#functions)
      - [Function](#function)
    - [Mystical associations](#mystical-associations)
      - [MysticalAssociations](#mysticalassociations)
      - [PathwayAssociation](#pathwayassociation)
    - [Danger and grading](#danger-and-grading)
      - [Danger](#danger)
      - [Downside](#downside)
      - [DangerClassification](#dangerclassification)
        - [OrthodoxArtifactClassification](#orthodoxartifactclassification)
        - [CityOfSilverClassification](#cityofsilverclassification)
        - [OtherClassification](#otherclassification)
    - [Sealing and containment](#sealing-and-containment)
      - [Containment](#containment)
    - [Item usage](#item-usage)
      - [Usage](#usage)
    - [Ingredients and potions](#ingredients-and-potions)
      - [Ingredient](#ingredient)
      - [PotionIngredientUse](#potioningredientuse)
      - [Potion](#potion)
      - [IngredientReference](#ingredientreference)
    - [Living characteristics](#living-characteristics)
      - [LivingCharacteristics](#livingcharacteristics)
    - [Corruption and imprints](#corruption-and-imprints)
      - [Corruption](#corruption)
      - [CorruptionSource](#corruptionsource)
      - [MentalImprint](#mentalimprint)
    - [Possession and state](#possession-and-state)
      - [Possession](#possession)
      - [ItemState](#itemstate)
    - [References](#references)
      - [Reference](#reference)
    - [Classification values](#classification-values)
      - [ItemType](#itemtype)
      - [PowerSourceOrigin](#powersourceorigin)
      - [FormationMethod](#formationmethod)
      - [Pathway](#pathway)
      - [StandardPathway](#standardpathway)
      - [KnownNonStandardPathway](#knownnonstandardpathway)
      - [Sequence](#sequence)
      - [CharacteristicSequence](#characteristicsequence)
      - [PowerLevel](#powerlevel)
      - [Sefirah](#sefirah)
      - [KnownTerrestrialSefirah](#knownterrestrialsefirah)

| Field      | Type / allowed values | Required |
| ---------- | --------------------- | -------- |
| `id`       | string                | Yes      |
| `name`     | string                | Yes      |
| `gameplay` | [Gameplay](#gameplay) | Yes      |
| `canon`    | [Canon](#canon)       | No       |

- Records live under `src/content/beyonder-items/`, one YAML file per item, named after its globally unique `id`.
- Artwork lives under `src/art/beyonder-items/`, using the same relative path as its record with the `.webp` extension. Items without art on the wiki have no file.
- Organize potion records and artwork in `potions/<pathway>/` using the pathway folder name. The catalog discovers files recursively and looks up potions by their documented pathway and sequence.

## Gameplay

No fields are defined. Use `{}`.

## Canon

| Field                   | Type / allowed values                           | Required |
| ----------------------- | ----------------------------------------------- | -------- |
| `types`                 | [ItemType](#itemtype)[] (unique) or `null`      | Yes      |
| `composition`           | [Composition](#composition)                     | Yes      |
| `origin`                | [Origin](#origin)                               | Yes      |
| `appearance`            | [Appearance](#appearance)                       | Yes      |
| `functions`             | [Function](#function)[] or `null`               | Yes      |
| `danger`                | [Danger](#danger)                               | Yes      |
| `alternativeNames`      | string[] (unique)                               | No       |
| `description`           | string                                          | No       |
| `mysticalAssociations`  | [MysticalAssociations](#mysticalassociations)   | No       |
| `usage`                 | [Usage](#usage)                                 | No       |
| `ingredient`            | [Ingredient](#ingredient)                       | No       |
| `potion`                | [Potion](#potion)                               | No       |
| `livingCharacteristics` | [LivingCharacteristics](#livingcharacteristics) | No       |
| `corruption`            | [Corruption](#corruption)                       | No       |
| `containment`           | [Containment](#containment)                     | No       |
| `possession`            | [Possession](#possession)                       | No       |
| `state`                 | [ItemState](#itemstate)                         | No       |
| `references`            | [Reference](#reference)[]                       | No       |

### Material composition

#### Composition

| Field          | Type / allowed values         | Required |
| -------------- | ----------------------------- | -------- |
| `constituents` | [Constituent](#constituent)[] | No       |
| `powerSources` | [PowerSource](#powersource)[] | No       |

#### Constituent

| Field                  | Type / allowed values                                          | Required |
| ---------------------- | -------------------------------------------------------------- | -------- |
| `kind`                 | `material`, `beyonder_characteristic`, `uniqueness`, `sefirah` | Yes      |
| `name`                 | string                                                         | No       |
| `quantity`             | number (> 0)                                                   | No       |
| `unit`                 | string                                                         | No       |
| `containsSpirituality` | boolean                                                        | No       |
| `pathway`              | [Pathway](#pathway)                                            | No       |
| `sequence`             | [CharacteristicSequence](#characteristicsequence)              | No       |
| `sefirah`              | [Sefirah](#sefirah)                                            | No       |
| `description`          | string                                                         | No       |

- `sequence` is allowed only when `kind` is `beyonder_characteristic`.
- `sefirah` is allowed only when `kind` is `sefirah`.

#### PowerSource

| Field         | Type / allowed values                   | Required |
| ------------- | --------------------------------------- | -------- |
| `description` | string                                  | Yes      |
| `origin`      | [PowerSourceOrigin](#powersourceorigin) | No       |
| `entity`      | string                                  | No       |
| `pathway`     | [Pathway](#pathway)                     | No       |
| `sequence`    | [Sequence](#sequence)                   | No       |
| `domain`      | string                                  | No       |

### Formation

#### Origin

| Field              | Type / allowed values                                    | Required |
| ------------------ | -------------------------------------------------------- | -------- |
| `formationMethods` | [FormationMethod](#formationmethod)[] (unique) or `null` | Yes      |
| `creators`         | string[] (unique)                                        | No       |
| `sourceEntities`   | string[] (unique)                                        | No       |
| `sourceItems`      | string[] (unique)                                        | No       |
| `creationLocation` | string                                                   | No       |
| `creationDate`     | string                                                   | No       |
| `creationEpoch`    | integer                                                  | No       |
| `creationProcess`  | string                                                   | No       |

### Physical appearance

#### Appearance

| Field         | Type / allowed values           | Required |
| ------------- | ------------------------------- | -------- |
| `forms`       | [PhysicalForm](#physicalform)[] | No       |
| `description` | string                          | No       |

#### PhysicalForm

| Field                    | Type / allowed values | Required |
| ------------------------ | --------------------- | -------- |
| `name`                   | string                | Yes      |
| `description`            | string                | No       |
| `manifestationCondition` | string                | No       |
| `materials`              | string[] (unique)     | No       |
| `symbols`                | string[] (unique)     | No       |
| `magicalLabels`          | string[] (unique)     | No       |
| `inscriptions`           | string[] (unique)     | No       |
| `inscriptionLanguage`    | string                | No       |

### Functions

#### Function

| Field                   | Type / allowed values                 | Required |
| ----------------------- | ------------------------------------- | -------- |
| `description`           | string                                | Yes      |
| `name`                  | string                                | No       |
| `modes`                 | array of `active`, `passive` (unique) | No       |
| `pathway`               | [Pathway](#pathway)                   | No       |
| `domain`                | string                                | No       |
| `correspondingSequence` | [Sequence](#sequence)                 | No       |
| `correspondingLevel`    | [PowerLevel](#powerlevel)             | No       |
| `target`                | string                                | No       |
| `range`                 | string                                | No       |
| `duration`              | string                                | No       |
| `conditions`            | string[] (unique)                     | No       |
| `limitations`           | string[] (unique)                     | No       |

### Mystical associations

#### MysticalAssociations

| Field         | Type / allowed values                       | Required |
| ------------- | ------------------------------------------- | -------- |
| `pathways`    | [PathwayAssociation](#pathwayassociation)[] | No       |
| `domains`     | string[] (unique)                           | No       |
| `authorities` | string[] (unique)                           | No       |
| `symbolisms`  | string[] (unique)                           | No       |
| `sefirot`     | [Sefirah](#sefirah)[] (unique)              | No       |
| `entities`    | string[] (unique)                           | No       |

#### PathwayAssociation

| Field          | Type / allowed values            | Required |
| -------------- | -------------------------------- | -------- |
| `pathway`      | [Pathway](#pathway)              | Yes      |
| `sequences`    | [Sequence](#sequence)[] (unique) | No       |
| `relationship` | string                           | No       |

### Danger and grading

#### Danger

| Field             | Type / allowed values                           | Required |
| ----------------- | ----------------------------------------------- | -------- |
| `downsides`       | [Downside](#downside)[] or `null`               | Yes      |
| `classifications` | [DangerClassification](#dangerclassification)[] | No       |
| `description`     | string                                          | No       |

#### Downside

| Field                  | Type / allowed values | Required |
| ---------------------- | --------------------- | -------- |
| `description`          | string                | Yes      |
| `triggeringConditions` | string[] (unique)     | No       |
| `affectedTargets`      | string[] (unique)     | No       |
| `duration`             | string                | No       |
| `cumulative`           | boolean               | No       |
| `mitigationMethods`    | string[] (unique)     | No       |

#### DangerClassification

Exactly one of: [OrthodoxArtifactClassification](#orthodoxartifactclassification), [CityOfSilverClassification](#cityofsilverclassification), [OtherClassification](#otherclassification).

##### OrthodoxArtifactClassification

| Field             | Type / allowed values                  | Required |
| ----------------- | -------------------------------------- | -------- |
| `system`          | `orthodox_churches` (fixed)            | Yes      |
| `grade`           | integer (`0`, `1`, `2`, `3`) or `null` | Yes      |
| `code`            | string (pattern `^[0-3]-[0-9]+$`)      | No       |
| `assigningChurch` | string                                 | No       |

- If `grade` is numeric and `code` is supplied, `code` must begin with that grade followed by `-`.

##### CityOfSilverClassification

| Field    | Type / allowed values      | Required |
| -------- | -------------------------- | -------- |
| `system` | `city_of_silver` (fixed)   | Yes      |
| `grade`  | `god_level`, `saint_level` | Yes      |

##### OtherClassification

| Field                   | Type / allowed values                                 | Required |
| ----------------------- | ----------------------------------------------------- | -------- |
| `system`                | string (except `orthodox_churches`, `city_of_silver`) | Yes      |
| `grade`                 | string                                                | Yes      |
| `assigningOrganization` | string                                                | No       |
| `code`                  | string                                                | No       |

### Sealing and containment

#### Containment

| Field                  | Type / allowed values | Required |
| ---------------------- | --------------------- | -------- |
| `sealed`               | boolean               | No       |
| `sealingMethods`       | string[] (unique)     | No       |
| `unsealingMethods`     | string[] (unique)     | No       |
| `storageRequirements`  | string[] (unique)     | No       |
| `handlingRequirements` | string[] (unique)     | No       |
| `handlingProhibitions` | string[] (unique)     | No       |
| `securityClearance`    | string                | No       |
| `permittedUse`         | string                | No       |
| `containmentLocation`  | string                | No       |

### Item usage

#### Usage

| Field                     | Type / allowed values | Required |
| ------------------------- | --------------------- | -------- |
| `activationMethods`       | string[] (unique)     | No       |
| `activationIncantation`   | string                | No       |
| `activationLanguage`      | string                | No       |
| `activationRequirements`  | string[] (unique)     | No       |
| `spiritualityRequired`    | boolean               | No       |
| `spiritualityRequirement` | string                | No       |
| `consumable`              | boolean               | No       |
| `maximumUses`             | integer (≥ 0)         | No       |
| `lifespan`                | string                | No       |
| `powerDissipates`         | boolean               | No       |
| `renewalMethods`          | string[] (unique)     | No       |
| `renewalInterval`         | string                | No       |
| `compatibleUsers`         | string[] (unique)     | No       |
| `requiredAffinity`        | string                | No       |

### Ingredients and potions

#### Ingredient

| Field                 | Type / allowed values                         | Required |
| --------------------- | --------------------------------------------- | -------- |
| `potionUses`          | [PotionIngredientUse](#potioningredientuse)[] | No       |
| `ritualUses`          | string[] (unique)                             | No       |
| `medicineUses`        | string[] (unique)                             | No       |
| `manufacturingUses`   | string[] (unique)                             | No       |
| `extractionMethod`    | string                                        | No       |
| `storageRequirements` | string[] (unique)                             | No       |

#### PotionIngredientUse

| Field          | Type / allowed values                         | Required |
| -------------- | --------------------------------------------- | -------- |
| `pathway`      | [Pathway](#pathway)                           | Yes      |
| `sequence`     | [Sequence](#sequence)                         | Yes      |
| `role`         | `main_ingredient`, `supplementary_ingredient` | Yes      |
| `quantity`     | number (> 0)                                  | No       |
| `unit`         | string                                        | No       |
| `alternatives` | string[] (unique)                             | No       |

#### Potion

| Field                      | Type / allowed values                         | Required |
| -------------------------- | --------------------------------------------- | -------- |
| `pathway`                  | [Pathway](#pathway)                           | Yes      |
| `targetSequence`           | [Sequence](#sequence)                         | Yes      |
| `mainIngredients`          | [IngredientReference](#ingredientreference)[] | No       |
| `supplementaryIngredients` | [IngredientReference](#ingredientreference)[] | No       |
| `formula`                  | string                                        | No       |
| `concoctionProcess`        | string                                        | No       |
| `advancementRitual`        | string                                        | No       |

#### IngredientReference

| Field      | Type / allowed values | Required |
| ---------- | --------------------- | -------- |
| `item`     | string                | Yes      |
| `quantity` | number (> 0)          | No       |
| `unit`     | string                | No       |

### Living characteristics

#### LivingCharacteristics

| Field               | Type / allowed values | Required |
| ------------------- | --------------------- | -------- |
| `present`           | boolean               | No       |
| `sentient`          | boolean               | No       |
| `activationState`   | string                | No       |
| `consciousness`     | string                | No       |
| `personality`       | string                | No       |
| `intentions`        | string                | No       |
| `activationMethods` | string[] (unique)     | No       |

### Corruption and imprints

#### Corruption

| Field                 | Type / allowed values                   | Required |
| --------------------- | --------------------------------------- | -------- |
| `externalCorruption`  | [CorruptionSource](#corruptionsource)[] | No       |
| `mentalImprints`      | [MentalImprint](#mentalimprint)[]       | No       |
| `trueGodhood`         | boolean                                 | No       |
| `purificationMethods` | string[] (unique)                       | No       |

#### CorruptionSource

| Field          | Type / allowed values | Required |
| -------------- | --------------------- | -------- |
| `description`  | string                | Yes      |
| `sourceEntity` | string                | No       |
| `conditions`   | string[] (unique)     | No       |
| `consequences` | string[] (unique)     | No       |

#### MentalImprint

| Field            | Type / allowed values | Required |
| ---------------- | --------------------- | -------- |
| `previousOwner`  | string                | No       |
| `intensity`      | string                | No       |
| `emotionalState` | string                | No       |
| `effects`        | string[] (unique)     | No       |

### Possession and state

#### Possession

| Field                 | Type / allowed values | Required |
| --------------------- | --------------------- | -------- |
| `currentPossessors`   | string[] (unique)     | No       |
| `previousPossessors`  | string[] (unique)     | No       |
| `currentAccommodator` | string                | No       |
| `location`            | string                | No       |

#### ItemState

| Field           | Type / allowed values | Required |
| --------------- | --------------------- | -------- |
| `destroyed`     | boolean               | No       |
| `consumed`      | boolean               | No       |
| `lost`          | boolean               | No       |
| `accommodated`  | boolean               | No       |
| `sealed`        | boolean               | No       |
| `powerDepleted` | boolean               | No       |

- If both `containment.sealed` and `state.sealed` are supplied, they must match.

### References

#### Reference

| Field     | Type / allowed values | Required |
| --------- | --------------------- | -------- |
| `source`  | string                | Yes      |
| `chapter` | integer (≥ 1)         | No       |
| `url`     | string (uri)          | No       |
| `notes`   | string                | No       |

### Classification values

#### ItemType

Open vocabulary (string). Known values:

- `ordinary_item`
- `mysticism_ingredient`
- `beyonder_characteristic`
- `uniqueness`
- `mystical_item`
- `extraordinary_item`
- `sealed_artifact`
- `amulet`
- `charm`
- `weapon`
- `beyonder_weapon`
- `ammunition`
- `potion`
- `medicine`
- `mysticism_book`
- `ritual_implement`
- `sefirah`

#### PowerSourceOrigin

Open vocabulary (string). Known values:

- `beyonder_characteristic`
- `uniqueness`
- `sefirah`
- `spirituality`
- `beyonder_ability`
- `bestowed_power`
- `spirit_world`

#### FormationMethod

Open vocabulary (string). Known values:

- `natural_formation`
- `beyonder_characteristic_precipitation`
- `characteristic_fusion`
- `craftsmanship`
- `ritualistic_magic`
- `power_infusion`
- `divine_response`
- `potion_concoction`
- `experimentation`

#### Pathway

Exactly one of: [StandardPathway](#standardpathway) or [KnownNonStandardPathway](#knownnonstandardpathway).

#### StandardPathway

- `fool`
- `error`
- `door`
- `visionary`
- `sun`
- `tyrant`
- `white_tower`
- `hanged_man`
- `darkness`
- `death`
- `twilight_giant`
- `demoness`
- `red_priest`
- `hermit`
- `paragon`
- `wheel_of_fortune`
- `moon`
- `mother`
- `chained`
- `abyss`
- `black_emperor`
- `justiciar`

#### KnownNonStandardPathway

- `eternal_aeon`
- `chaos_primogenitor`
- `patriarch`
- `chaos_mist`
- `tail_devourer`
- `condenser`
- `everlasting`
- `second_law`
- `sublunary_eye`
- `eternal_edict`

#### Sequence

Integer: `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`.

#### CharacteristicSequence

Integer: `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`.

#### PowerLevel

- `low_sequence`
- `mid_sequence`
- `high_sequence`
- `saint`
- `angel`
- `king_of_angels`
- `true_god`
- `above_the_sequence`

#### Sefirah

Open vocabulary (string). Known values: [KnownTerrestrialSefirah](#knownterrestrialsefirah).

#### KnownTerrestrialSefirah

- `sefirah_castle`
- `chaos_sea`
- `river_of_eternal_darkness`
- `brood_hive`
- `knowledge_moor`
- `tenebrous_world`
- `key_of_light`
- `city_of_calamity`
- `nation_of_disorder`
