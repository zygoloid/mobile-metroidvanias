# Unstrung

A phone metroidvania for one thumb. You are a hatchling spider in a house-sized broken instrument. Every leap leaves a thread you can walk on, trip enemies with, and hear.

**To play:** open `index.html` on a phone in portrait. It is a single self-contained file. Progress is saved in the browser.

- **Tap** to crawl somewhere, **hold** to keep crawling toward your finger.
- **Drag** to aim, let go to leap. Bring your thumb back to the ring to cancel.
- **Touch in mid-air** does whatever your aunts have taught you.

## Building

    node build.mjs

joins `src/*.js`, `src/index.html` and the fonts into `index.html`. Edit the sources, not `index.html`. It also writes `out/test.html`, which the tools use.

| File | What it holds |
|---|---|
| `01-util`, `02-geom` | maths, room geometry, collision, flight physics |
| `03-world`, `04-story` | rooms, doors, dialogue, abilities |
| `05-game`, `06-ents` | player, gestures, camera, enemies, bosses |
| `07-render`, `08-draw`, `09-audio` | drawing and sound |
| `10-ui`, `11-main` | menus, map, endings, input, main loop |

## Testing

Run from this directory after a build. `solver.js` needs only Node; most others need Playwright with Chromium (`npm install && npx playwright install chromium`).

| Command | What it checks |
|---|---|
| `node tools/solver.js` | every room and sister can be reached, in ability order |
| `SEED=1 node tools/play.js` | a bot plays the real game from title to ending (boss kills are skipped; it occasionally gives up on a door) |
| `node tools/boss.js p7` | a boss can be beaten fairly (also `o7`, `w6`, `k7`, `b6`) |
| `node tools/t7.js 0/2`, `1/2` | nobody ends up stuck hanging in the air |
| `node tools/t4.js` | saving, menus, the turning house |
| `node tools/through.js`, `gates2.js`, `titles.js` | arrivals, shut gates, room titles |
| `node tools/perf.js` | script time per frame at 4x CPU throttle |

`DESIGN.md` has the ideas behind it, and `REPORT.md` what testing found.

The typeface is IM Fell DW Pica, under the SIL Open Font License (`FONT-LICENSE.txt`).
