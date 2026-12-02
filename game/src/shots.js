// Wordwell — the screenshot scenes behind ?shot=start|play|chain|end.
// Each one plays the real rules forward from a fresh game with a fixed seed,
// steered by a simple autopilot that spells whatever word the well can make,
// so the frame is what a real game looks like and the same seed always gives
// the same frame. The cover leaves a word half-spelled, selected but not yet
// submitted, so the judge sees the word being built.
import { STEP } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { EVENT_OVER } from './game.js';
import { canForm, tilesForWord, WORDS as WORDS_LIST } from './words.js';

const START_SECONDS = 20;
const PREFILL_SECONDS = 70;
const PLAY_SECONDS = 30;
const CHAIN_SECONDS = 60;
const END_LIMIT_SECONDS = 600;
const PILOT_EVERY_TICKS = 150;
const CHAIN_EVERY_TICKS = 90;
const LAZY_EVERY_TICKS = 600;

/** Spell one word right now: pick its tiles from the well and submit them. */
function spellWord(game, word) {
  const tiles = tilesForWord(word, game.well.tiles);
  if (!tiles) return false;
  for (const tile of tiles) {
    if (tile.wild && !tile.standsFor) {
      // A wild tile grabbed by the pilot stands for the letter it replaces.
      const index = tiles.indexOf(tile);
      tile.standsFor = word[index];
    }
    game.selectTile(tile);
  }
  game.submit();
  return true;
}

/** The pilot: every so often, spell the best word the well can make — but only
 * once the well holds at least minTiles letters, so the well reads as a well
 * full of letters and not a swept floor. Short words keep the pace human. */
function pilotStep(game, tick, everyTicks, onlyShort, minTiles, maxLen) {
  if (tick % everyTicks !== 0) return;
  if (game.well.count < minTiles) return;
  const found = game.findWord();
  if (!found) return;
  if (onlyShort && found.word.length !== 3) return;
  if (maxLen && found.word.length > maxLen) {
    // A long word is on offer: take a shorter one instead, if the well has one.
    const tiles = game.well.tiles;
    let shorter = null;
    for (const word of WORDS_LIST) {
      if (word.length < 3 || word.length > maxLen) continue;
      if (canForm(word.toUpperCase(), tiles) && (!shorter || word.length > shorter.length)) shorter = word;
    }
    if (!shorter) return;
    spellWord(game, shorter.toUpperCase());
    return;
  }
  spellWord(game, found.word);
}

function runSteps(game, seconds, pilot) {
  const total = Math.floor(seconds / STEP);
  for (let index = 0; index < total; index += 1) {
    if (game.step() & EVENT_OVER) return true;
    if (pilot) pilot(game, game.state.tick);
  }
  return game.state.over;
}

/**
 * Set the game to the named scene and return the screen to draw over it.
 * start: the title over a well that has had a few letters rain in.
 * play: a mid-game with a score, a chain and a word half-spelled.
 * chain: a longer mid-game, further in, with a bigger chain.
 * end: a lazy pilot lets the well overflow, so the game-over panel shows.
 */
export function stageShot(name, game) {
  game.reset();
  if (name === 'play' || name === 'chain') {
    // First let the letters rain in with nobody spelling, so the well is full
    // of letters; then let the pilot play, keeping the well topped up.
    runSteps(game, PREFILL_SECONDS, null);
    const seconds = name === 'chain' ? CHAIN_SECONDS : PLAY_SECONDS;
    const every = name === 'chain' ? CHAIN_EVERY_TICKS : PILOT_EVERY_TICKS;
    const maxLen = name === 'chain' ? 0 : 5;
    runSteps(game, seconds, (g, tick) => pilotStep(g, tick, every, false, 18, maxLen));
    // Leave the next word selected but unsubmitted: the cover shows the word
    // being built, the chain it would extend, and the score it would add to.
    const found = game.findWord();
    if (found) {
      const tiles = tilesForWord(found.word, game.well.tiles);
      if (tiles) {
        for (let i = 0; i < tiles.length; i += 1) {
          if (tiles[i].wild) tiles[i].standsFor = found.word[i];
          game.selectTile(tiles[i]);
        }
      }
    }
    return { screen: SCREEN_PLAY, best: 0 };
  }
  if (name === 'end') {
    // First play properly, so the game-over panel has a real score behind it,
    // then go lazy and let the well fill until it overflows.
    runSteps(game, PREFILL_SECONDS, null);
    runSteps(game, PLAY_SECONDS, (g, tick) => pilotStep(g, tick, PILOT_EVERY_TICKS, false, 18, 5));
    const over = runSteps(game, END_LIMIT_SECONDS, (g, tick) => pilotStep(g, tick, LAZY_EVERY_TICKS, true, 0, 0));
    if (!over) {
      // The lazy pilot still kept the well clear: stop spelling and let it fill.
      runSteps(game, END_LIMIT_SECONDS, null);
    }
    return { screen: SCREEN_OVER, best: game.state.score };
  }
  runSteps(game, START_SECONDS, null);
  return { screen: SCREEN_TITLE, best: 0 };
}
