# Rooms

## Terms

- Sequence: one run through a map.
- Floor: the nodes at the same depth in a sequence.
- Map node: a position on the run map. Each map node holds one room.
- Room: what the player enters at a node. Each room is either a challenge room or a safe room.
- Challenge: the strategic activity played in a challenge room.

## Shared rules

- Each challenge defines its own turn order.
- Every pathway must be able to win every challenge room. Strengths and efficiency may differ.
- Every challenge room can end a run.
- Safe rooms cannot end a run.
- Challenge rooms are full strategic challenges, not random narrative events or disguised combat health bars.
- Room mechanics must be understandable and replayable.

## Challenge rooms

The MVP has three challenge types:

- [Combat](challenge/combat.md)
- [Social](challenge/social.md)
- [Investigation](challenge/investigation.md)

## Safe rooms

- [Safe Havens](safe/safe-havens.md)
- [Shops](safe/shops.md)
