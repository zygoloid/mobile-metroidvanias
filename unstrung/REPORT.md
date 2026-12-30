# UNSTRUNG: critique of the first draft, and what was done

## How it was examined
| Tool | Question it answers |
|---|---|
| `tools/solver.js` | Can every room and all 59 in-room sisters be reached, in ability order? |
| `tools/play.js` | Can the shipped game code be played from title to ending? (knows the route; boss kills are skipped) |
| `tools/explore.js` | How long does it take someone with no map knowledge? (boss kills are skipped and charged 50 s) |
| `tools/boss.js` | Can each boss be beaten with only leaps, threads and pounces? |
| `tools/t7.js` | Random leaps in all 55 rooms: does the player ever hang or get lost? |
| `tools/perf.js` | JS cost per frame at 4x CPU throttle |
| `tools/t2.js, t4.js, t5.js, t6.js`, `view.js`, `rooms.js` | Touch input, saving, enemies, and pictures of everything |

## Weaknesses found and fixed
1. **Softlock (serious).** A second fall into needles within ~1.4 s of the first dropped you through the floor for good. Happened in roughly half the rooms. Cause fixed, watchdog added, 55/55 rooms now clean.
2. **Pip was close to unbeatable.** The bells hung out of reach and the stun ran out before you could cross the arena. Bells lowered, ledges moved, longer stun, four hits instead of five. 0/20 wins before, 10/10 after.
3. **Your own web could foul the Great Harp.** Old threads caught peg-to-peg leaps. A peg that still wants a string now lets you pass through them.
   Worse, an ordinary thread lying beside a string's path counted as a duplicate, so the string never formed. It gives way now. The first harp's top pin was also at the very limit of a leap; it is lower, and pins are easier to catch.
4. **Combat was never taught.** First beetle and wasp now have a scratched note beside them. Landing a boss hit returns a leg. After losing to a boss, a small voice in your hair tells you the trick.
5. **Easy to lose the thread mid-game.** Aunt Pholcus's hints now prick a glowing hole in the map, and stringing a voice marks the next place.
6. **Phone life.** Closing the tab used to send you back to a lamp. It now resumes where you stood. A touch cancelled by the OS no longer leaves you dangling.
7. **Looks.** Title buttons were unreadable over the light, toasts sat on room titles, the counters clashed with the map and vanished in the Silk Rooms, corners smeared as the House turned over, and two Hush pegs were off-screen.

## Found by the first human player
- **The hub's entrance was a trap.** Arriving from Under the Lid, the floor capped the shaft and the only gap faced needles. The bots found a one-in-thousands leap and called it reachable. The shaft is open now, the Belfry entrance got a step, and `tools/entries.js` measures what share of ordinary leaps gets you out of every doorway.

- **Arrivals.** Doorways could put you on needles, on polished brass, or through a wall. You now arrive on honest footing in view of the door (`through.js`, `slick.js`, `spikes.js`).
- **Gates leaked.** A leap clipping a shut gate's corner could slip past it, which let the Wall-Walker be reached without the bubble. Gates are solid throughout (`gates2.js`, `solver_nobell.js`).
- **Enemies near doors** now start away from you and walking away, wasps stay out of water, and the teaching beetle keeps to an open ledge.
- **Notes and names.** Instructions wait for the ability they describe; room titles avoid writing on the wall (`titles.js`).
- **Endgame.** The Silk Rooms had no way home, and the last sisters were hard to track down. Both fixed, and finding all 63 now has a proper ending.
- **Aiming.** Leaps can be cancelled at a visible ring, and aim help no longer bends small drags (`lock.js`, `t25.js`).
- **The Glass Choir puzzle had no point.** The boss room could be entered from above, skipping it. The top is now a way out only, latched from inside, so the puzzle is the way in and the latch is a shortcut to Goblet Shelf.
- **A sister sat under needles** in Goblet Shelf with too little room to reach her unhurt. `tools/pricks.js` now measures the clearance on the way to every sister.
- **There was one dance gate, and it could be walked round.** It is sealed, and there are four more, one in each other region (`tools/dancegates.js` checks that shut means shut).
- **The final chase never ran.** Its switch was set on the wrong object, so the Reeling Room was an empty climb with an inert checkpoint in the middle. The bot finished regardless and nothing checked that it was being chased. Fixed, retuned and made visible; `tools/chase.js` measures it and `tools/t27.js` shows it.
- **Then it was too easy, above all with the third leap.** The tide was tuned to a slow bot. It now stays in view, matches the climber's pace, counts only height landed on, and is not frozen by aiming. The 42-sister third leap is a short hop (three leaps reach 16 tiles, was about 20).

## Final numbers (first release, before the player's reports)
- Solver: 55/55 rooms, 59/59 in-room sisters. Hang hunt: 55/55 rooms clean.
- Bosses with fair play: 5/5 wins each. Pip 10/10 since the rework.
- Route-aware full playthroughs: 14/18 on the last batch. The four misses were the bot giving up on a door or an aunt after a few tries; the chase, re-tested alone, was 16/16.
- JS per frame at 4x throttle: median 0.7-2.7 ms, p95 under 6 ms. Rooms load in 45-250 ms.

## Still weak
- **One human player so far**, who finished it with all 63 sisters. Their reports are listed above.
- **Phone performance is unmeasured.** Script cost is measured in a throttled desktop browser; GPU fill, heat and Safari behaviour are not.
- **Sound was not heard.** The audio engine runs without errors; the mix is unjudged.
- Playtime is simulated: no-map explorers finish in about 58-83 min with near-perfect play. About half the explorer runs stall because the bot never revisits rooms after gaining an ability. Real first runs should be longer.
- Belfry and Clock can be done in either order, so difficulty there is flat rather than rising.
- Six ordinary enemy types is lean for the last third.

## Extensions worth making
- Share your concert as a short clip or a link, since each player's is different.
- A daily room: one generated cell, fewest threads wins.
- New Game Minus: the House already strung, and you start by taking it down.
- Two-thumb duet: a second player's sister on the same phone.
