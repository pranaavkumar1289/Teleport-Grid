# Game design

## Core loop
Read the board → plan a route → move one tile → teleport through a matching symbol → avoid blocked cells → reach the exit.

## Design goals
- Teach portal pairing safely before introducing pressure.
- Make blocked destinations readable and recoverable.
- Keep every puzzle state on one screen.
- Reward efficient routes without making exploration feel punishing.

## Board
The playfield is a 10-column by 7-row orthogonal grid. A move advances exactly one cell. Portals activate on entry and transfer the player to the paired endpoint when it is not blocked.

## Feedback
Cyan indicates the player and active system, violet indicates portal endpoints, slate indicates impassable geometry, and green indicates the exit.