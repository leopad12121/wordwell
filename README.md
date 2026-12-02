# Wordwell — letters rain, words save you

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leopad12121/wordwell/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leopad12121/wordwell/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete, original word game that runs in a desktop browser from
static files, with no install and no network.

## The game

Letters rain into a seven-column well. Spell words from the tiles in the well —
click tiles, or type their letters — and press ENTER to spell the word. Spelled
tiles vanish and the letters above drop down. If a tile crosses the red
overflow line at the top of the well, the game is over.

**The twist: chain words letter-to-letter.** If CAT is your last word, your
next word must start with T to keep the chain going — and every chained word
multiplies your score, up to x5. A ★ wild tile spells any letter. Clearing a
whole column pays +50. Every six words the letters fall faster.

- A word needs 3–8 letters and must be in the Wordwell book (1,730 common
  English words, baked into the game — no network, ever).
- Score, best score, level, chain multiplier, best word and longest chain are
  all on screen, with a how-to-play panel beside the well.

## Controls

- Click tiles in the well, or type letters, to build a word
- ENTER — spell the word
- Backspace — take back the last letter
- P or Esc — pause
- M — mute

## How to run

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. Or serve `game/` with
any static HTTP server and open `index.html`.

## Layout

- `main.ts` — the entry program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` with the vendored make.fun library
- `serve.ts` — a tiny static server for `game/`
- `game/index.html` — the page shell and canvas
- `game/src/main.js` — boot, the fixed-step loop, screens, `?shot=` staging
- `game/src/config.js` — tuning constants and the letter economy
- `game/src/random.js` — the seeded RNG (mulberry32); the same seed deals the
  same letters, so staged screenshots are reproducible
- `game/src/words.js` — the dictionary (1,730 words), word lookup and wild-tile
  matching
- `game/src/well.js` — the well: the grid of tiles, drops, removal, gravity
- `game/src/game.js` — score, chain, level, selection, falling letters
- `game/src/render.js` — all canvas drawing: well, tiles, HUD, screens
- `game/src/input.js` — keyboard and mouse input
- `game/src/audio.js` — sounds synthesised with WebAudio, no audio files
- `game/src/shots.js` — deterministic screenshot staging (a pilot plays the
  real rules forward from a fixed seed)
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged from the kit

## Screenshots

`shots.json` maps each screenshot to the staging URL that produced it
(`?shot=...&seed=...`); every screenshot is a real render of this game's own
code in a browser.

## License

MIT — see `LICENSE`.
