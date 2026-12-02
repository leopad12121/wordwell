// Wordwell — tuning constants and the letter economy.
// One place holds every number the game balances on, so a balance change is one edit here.
export const STEP = 1 / 60;

export const COLS = 7;
export const ROWS = 8;

export const TILE = 62;
export const GAP = 6;

// The well's top-left corner on the 1280x800 canvas, and the right-hand panel.
export const WELL_X = 96;
export const WELL_Y = 118;
export const PANEL_X = 640;
export const PANEL_W = 544;

export const MIN_WORD = 3;
export const MAX_WORD = 8;

// A letter falls this often at level 1; each level multiplies the gap by FALL_SHRINK.
export const FALL_FIRST_SECONDS = 2.6;
export const FALL_SHRINK = 0.9;
export const FALL_MIN_SECONDS = 1.05;
export const WORDS_PER_LEVEL = 6;

// A word of this many letters earns the length multiplier beside it.
export const LENGTH_MULTIPLIER = { 3: 1, 4: 1.5, 5: 2, 6: 2.5, 7: 3, 8: 3.5 };

// Chained words (a word starting with the previous word's last letter) multiply the
// score by the chain count, capped here; a word that does not chain resets the chain.
export const CHAIN_MAX = 5;

// Emptying a whole column in one word pays this flat bonus on top of the word.
export const COLUMN_CLEAR_BONUS = 50;

// One wild tile in every WILD_EVERY drops: a golden tile that stands for any letter.
export const WILD_EVERY = 12;

// Scrabble-style letter values: common letters are cheap, rare letters pay.
export const LETTER_VALUE = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

// Drop weights, roughly English letter frequency, so the well stays spellable.
export const LETTER_WEIGHTS = {
  A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1, K: 1, L: 4,
  M: 2, N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6, U: 4, V: 2, W: 2, X: 1,
  Y: 2, Z: 1,
};

export const COLOURS = {
  bg: '#101827',
  bgDeep: '#0b1220',
  well: '#16233a',
  wellLine: '#2a3d5c',
  tile: '#f2c14e',
  tileEdge: '#b98a1e',
  tileRare: '#e07840',
  tileWild: '#ffd94d',
  tileText: '#231a05',
  selected: '#57c785',
  selectedEdge: '#2e8b57',
  invalid: '#e05d5d',
  text: '#f4f1e6',
  muted: '#9fb0c8',
  accent: '#57c785',
  gold: '#f2c14e',
  panel: '#141f31',
  panelLine: '#263a55',
};
