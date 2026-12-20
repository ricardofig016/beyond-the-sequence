# Investigation

Investigation is a challenge room where the player expands their network across a procedurally generated graph while opposing nodes try to dismantle it.

**Objective:** Acquire the target node.

## Board

- The board is an undirected graph. Its board nodes are separate from the run's map nodes.
- The player starts with two connected nodes at the bottom of the graph.
- A single target node sits at the top.
- The graph starts as one connected component with multiple routes to the target.
- The graph and all node properties stay visible throughout the challenge.

### Graph generation

These parameters are provisional:

| Parameter                            |                           Value |
| ------------------------------------ | ------------------------------: |
| Total nodes                          |                        12 to 16 |
| Total connections                    | 1.3 to 1.6 times the node count |
| Maximum initial connections per node |                               4 |
| Horizontal traversal                 |             About 3 connections |
| Vertical traversal                   |             About 6 connections |

- Keep the graph narrow and vertical.
- Favour connections within a horizontal layer or between adjacent layers.

### Nodes

Each node has three properties:

- **Concealment.** The node's remaining numerical concealment.
- **Methods.** One or more associated investigative methods.
- **Intention.** An optional pending opposition action.

Node colours show ownership and adjacency:

- **Green:** Owned by the player.
- **Orange:** Unowned and adjacent to at least one green node.
- **Gray:** Unowned and without green neighbours.

The target looks distinct but follows the same rules as every other node.

## Concealment and acquisition

Provisional starting concealment:

| Node          | Concealment |
| ------------- | ----------: |
| Starting node |           0 |
| Ordinary node |      2 to 4 |
| Target        |           5 |

- Concealment cannot fall below zero.
- A node is acquired automatically when its concealment is zero and it is adjacent to a green node.
- Acquisition repeats through connected nodes with zero concealment until no more can be acquired.
- If a green node's concealment rises above zero, it stops being green.
- Recalculate ownership, adjacency, and acquisition whenever concealment or connectivity changes.

## Targeting

- Green and orange nodes are targetable by default. Gray nodes are not.
- Card effects may override targeting restrictions and interact with gray nodes.
- A card with methods but no Investigation-specific effect can be played on any node, including gray nodes, even without a match.
- Effects can create or remove connections.

## Methods

| Method        | Lucide icon               |
| ------------- | ------------------------- |
| Deduction     | `brain`                   |
| Divination    | `sparkles`                |
| Infiltration  | `footprints`              |
| Interrogation | `message-circle-question` |
| Surveillance  | `eye`                     |

- Every node has methods. It has exactly one method 70% of the time, exactly two 25% of the time, and exactly three 5% of the time.
- A card can have zero or more methods. It can have an Investigation-specific effect whether or not it has methods.

### Method matching

- When the player plays a card on a node, determine which methods the card and node share.
- Each shared method triggers its matching effect once.
- Matching is optional. A mismatch does not prevent the card's main effect from resolving.
- Resolve matching effects in alphabetical order by method name, before the card's other effects.
- Each matching effect uses the current board state, including changes from earlier effects.
- An effect with no valid target does nothing.

| Method        | Matching effect                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| Deduction     | Reduce the concealment of a random orange node and all adjacent orange nodes by 1.                       |
| Divination    | Reduce a random orange node's concealment by 2.                                                          |
| Infiltration  | Create a connection between a random orange node and a random green node that are not already connected. |
| Interrogation | Cancel a random orange node's intention.                                                                 |
| Surveillance  | Block a random orange node from having an intention next turn.                                           |

## Opposition

- Only orange nodes can receive intentions, including the target while it is orange.
- Each node can hold at most one pending intention.
- Intentions and their effects are visible. Targets are neither chosen nor shown at assignment.
- Newly orange nodes become eligible during the next intention generation phase.

### Intentions

Intention details, orange-node selection, and resolution order need playtesting.

| Intention | Effect                                                                |
| --------- | --------------------------------------------------------------------- |
| Retaliate | Deal damage to the player.                                            |
| Reconceal | Set an adjacent green node's concealment to 1.                        |
| Sever     | Remove one random connection between an orange node and a green node. |
| Censor    | Disable a method.                                                     |
| Conceal   | Increase concealment by 1.                                            |

- Sever can disconnect the graph or isolate the target.
- Other intentions to define later: Reinforce, Disrupt, Expose, Mislead, Misdirect, and Obstruct.

### Cancellation

- A node's pending intention is cancelled immediately if the node stops being orange.
- This is the only automatic cancellation rule. Explicit effects can modify intentions independently.
- Cancelled intentions are not regenerated during the current round, even if the node becomes orange again.

## Pressure

Pressure rises with elapsed turns. It changes only the proportion of orange nodes that receive intentions during generation.

| Turns     | Pressure | Orange nodes receiving intentions |
| --------- | -------- | --------------------------------: |
| 1 to 3    | Low      |                               25% |
| 4 to 6    | Elevated |                               50% |
| 7 to 9    | High     |                               75% |
| 10 onward | Critical |                              100% |

Round the number of intentions up to the nearest integer:

```text
intentionCount = ceil(orangeNodeCount × pressureMultiplier)
```

- After playtesting, consider whether Pressure should also increase effect strength or make more dangerous intentions available or more common.

## Turn structure

### Initialization

1. Generate the graph, including the two starting green nodes and the target.
2. Assign concealment and methods.
3. The player goes first. Turn 1 starts without intentions.

### Player turn

1. Resolve player actions.
2. After each effect, update ownership, accessibility, and pending intentions.

### Opposition turn

1. Resolve pending intentions in a predictable order. Choose targets and apply each intention's effect as it resolves.

### Round transition

1. Advance the turn counter.
2. Update Pressure.
3. Generate and assign intentions for the new round. This happens only once per round.

Repeat until the challenge ends.

## Outcomes

- **Victory:** The target becomes green. The challenge ends immediately.
- **Run loss:** No green nodes remain. The run ends immediately.
- A disconnected or unreachable target does not end the challenge.
- There is no turn limit. Critical Pressure stays active indefinitely.
- The player can abandon the run, but cannot separately concede the challenge and continue the run.

## Rewards

- Victory rewards money and a Sequence card.
- Exact reward distributions remain undecided.
