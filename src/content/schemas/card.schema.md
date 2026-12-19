# Card

- [Card](#card)
  - [CardOrigin](#cardorigin)
  - [Encounter](#encounter)

| Field           | Type / allowed values       | Required  |
| --------------- | --------------------------- | --------- |
| `name`          | string                      | Yes       |
| `cost`          | number                      | Yes       |
| `category`      | `generic`, `pathway`        | Yes       |
| `origin`        | [CardOrigin](#cardorigin)[] | See below |
| `combat`        | [Encounter](#encounter)     | No        |
| `social`        | [Encounter](#encounter)     | No        |
| `investigation` | [Encounter](#encounter)     | No        |

- `origin` is required for `pathway` cards and forbidden for `generic` cards.

## CardOrigin

| Field      | Type / allowed values | Required |
| ---------- | --------------------- | -------- |
| `pathway`  | string                | Yes      |
| `sequence` | integer from 1 to 9   | Yes      |

## Encounter

| Field  | Type / allowed values | Required |
| ------ | --------------------- | -------- |
| `text` | string                | Yes      |
