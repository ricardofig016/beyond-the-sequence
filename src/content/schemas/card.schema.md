# Card

- [Card](#card)
  - [CardOrigin](#cardorigin)
  - [Challenge](#challenge)

| Field           | Type / allowed values       | Required  |
| --------------- | --------------------------- | --------- |
| `name`          | string                      | Yes       |
| `cost`          | number                      | Yes       |
| `category`      | `generic`, `pathway`        | Yes       |
| `origin`        | [CardOrigin](#cardorigin)[] | See below |
| `combat`        | [Challenge](#challenge)     | No        |
| `social`        | [Challenge](#challenge)     | No        |
| `investigation` | [Challenge](#challenge)     | No        |

- `origin` is required for `pathway` cards and forbidden for `generic` cards.

## CardOrigin

| Field      | Type / allowed values | Required |
| ---------- | --------------------- | -------- |
| `pathway`  | string                | Yes      |
| `sequence` | integer from 1 to 9   | Yes      |

## Challenge

| Field  | Type / allowed values | Required |
| ------ | --------------------- | -------- |
| `text` | string                | Yes      |
