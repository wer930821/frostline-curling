# frostline-curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/wer930821/frostline-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/wer930821/frostline-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**FROSTLINE — curling, but the ice remembers every stone.** Each throw carves a
frost groove into the sheet; later stones that run inside a groove lose less
speed and get steered along the carved line. Build a highway to the button
early, ride your own lines home late — or carve a decoy and watch the rival
skip ride it straight out of the house.

## Quantified systems

- **Groove-field physics** — a 103×20 cell memory grid over the sheet; groove
  depth cuts friction up to 38% when aligned and its gradient steers stones.
  Grooves persist for the whole end and reset on fresh ice.
- **4 sheets** (Home, Glasshouse, Peat Bog, Aurora Dome) × distinct friction,
  curl and groove-bite values; 3 unlock through the career.
- **3 AI skips** (rookie → club captain → The Cartographer) that read the
  house, call guard / draw / takeout, solve shots with the same physics
  simulation the player sees, and sweep their own stones.
- **8-rink career ladder**, **12 puzzle ends** with preset houses and star
  ratings, quick match (4/6/8/10 ends), and 2-player hotseat.
- **Real rules**: hammer rotation, blank ends keep the hammer, free-guard-zone
  protection with stone restoration, hog-line removal, extra end on a tie.
- **Throw model**: mouse aim with ghost-simulated path preview, charge power
  meter with GUARD / DRAW / TAKEOUT weight zones, 5-step curl spin that bites
  as the stone slows, brush sweeping with stamina and a visible frost trail.
- **Shot grading** (S/A/B/C per throw), end-by-end scoreboard, sheet minimap
  with counting-stone readout, career/puzzle/stats persistence in localStorage.
- **All-synthesized audio**: stone rumble tied to speed, collision clacks,
  sweep swishes, score chimes. No assets, no network, one HTML file.

## Controls

- Move mouse — aim line · hold mouse / SPACE — charge power · release — throw
- ← / → or A / D — set curl spin
- While your stone slides: hold the mouse just ahead of it to sweep
- Esc — pause

## Run it

```sh
# any static server, or just open the file:
open game/index.html
# hand-in dossier (Node 22):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
