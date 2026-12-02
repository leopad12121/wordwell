// Wordwell — boot and the one loop.
// The game moves between four screens: title, play, paused and game over. The
// world advances in fixed 1/60 s steps (several in a slow frame, none in a fast
// one), and the renderer paints what is there. Nothing here reads the clock for
// the game itself: the seed comes from ?seed=, or from a counter that steps once
// per new game in this visit, so two visits play the same opening deal and the
// staged screenshots are reproducible.
//
// ?seed=N fixes the letter deal. ?shot=start|play|chain|end (with &seed=N)
// stages that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { STEP } from './config.js';
import { createRandom } from './random.js';
import { createGame, EVENT_INVALID, EVENT_LEVEL, EVENT_OVER, EVENT_WORD } from './game.js';
import { ACTION_CONFIRM, ACTION_MUTE, ACTION_PAUSE, createInput } from './input.js';
import { createAudio } from './audio.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall is dropped, not replayed. */
const MAX_FRAME = 0.25;
/** The opening deal for a visit with no ?seed=: each new game steps the seed on. */
const FIRST_SEED = 20261203;
const SEED_STEP = 7919;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const fixedSeed = Number.isInteger(seedParam) ? seedParam : null;

const canvas = document.getElementById('game');
const status = document.getElementById('status');
let gameNumber = 0;

function nextSeed() {
  if (fixedSeed !== null) return fixedSeed;
  gameNumber += 1;
  return FIRST_SEED + (gameNumber - 1) * SEED_STEP;
}

const game = createGame(createRandom(nextSeed()));
const renderer = createRenderer(canvas);
const audio = createAudio();
// A read-only handle for automated play-tests: score, words and screen state.
window.__wordwell = { game };

function runShot(name) {
  const scene = stageShot(name, game);
  let painted = 0;
  function paint() {
    renderer.draw(game, game.well, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, onTileClick);
  let screen = SCREEN_TITLE;
  let best = 0;
  let accumulator = 0;
  let last = performance.now();

  function announce(message) {
    status.textContent = message;
  }

  function onTileClick(x, y) {
    if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
      startGame();
      return;
    }
    if (screen !== SCREEN_PLAY) return;
    const cell = renderer.tileAt(x, y);
    if (!cell) return;
    const tile = game.well.columns[cell.col][cell.row];
    if (!tile) return;
    const before = game.state.current;
    game.toggleTile(tile);
    if (game.state.current !== before) audio.select();
  }

  function startGame() {
    game.reset();
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce('Playing. Spell words from the letters in the well.');
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (game.state.score > best) best = game.state.score;
    audio.over();
    announce(`Game over. Score ${game.state.score}. Best ${best}.`);
  }

  function handleActions() {
    const actions = input.takeActions();
    if (actions & ACTION_MUTE) {
      const muted = audio.toggleMute();
      announce(muted ? 'Muted.' : 'Sound on.');
    }
    if (actions & ACTION_CONFIRM) {
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) startGame();
      else if (screen === SCREEN_PLAY) {
        const event = game.submit();
        if (event & EVENT_WORD) audio.spell(game.state.chain);
        else if (event & EVENT_INVALID) audio.invalid();
        if (event & EVENT_LEVEL) audio.level();
      } else if (screen === SCREEN_PAUSED) screen = SCREEN_PLAY;
    }
    if (actions & ACTION_PAUSE) {
      if (screen === SCREEN_PLAY) {
        screen = SCREEN_PAUSED;
        announce('Paused.');
      } else if (screen === SCREEN_PAUSED) {
        screen = SCREEN_PLAY;
        announce('Playing.');
      }
    }
    for (const typed of input.takeTyped()) {
      if (screen !== SCREEN_PLAY) continue;
      if (typed.kind === 'backspace') game.backspace();
      else if (typed.kind === 'letter') {
        if (game.typeLetter(typed.letter)) audio.select();
      }
    }
  }

  function step() {
    if (screen === SCREEN_TITLE) {
      // The title screen's backdrop: letters rain in slowly behind the panel,
      // and the well never fills while nobody is playing.
      if (game.state.tick < 20 * 60) game.step();
      return;
    }
    // Scoring happens on submit, in handleActions; a step only ever ends the
    // game, by letting a tile cross the overflow line.
    if (game.step() & EVENT_OVER) endGame();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    if (screen === SCREEN_TITLE || screen === SCREEN_PLAY) {
      while (accumulator >= STEP && (screen === SCREEN_TITLE || screen === SCREEN_PLAY)) {
        step();
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(game, game.well, screen, best);
  }

  // Leaving the tab pauses a running game rather than letting letters fall unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Wordwell. Press Enter or click to play.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
