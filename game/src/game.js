// Wordwell — the game itself: score, chain, level, selection, falling letters.
// One fixed step (1/60 s) advances everything; nothing here reads the clock, so the
// same seed and the same inputs always replay the same game.
import {
  CHAIN_MAX, COLUMN_CLEAR_BONUS, FALL_FIRST_SECONDS, FALL_MIN_SECONDS, FALL_SHRINK,
  LENGTH_MULTIPLIER, LETTER_VALUE, LETTER_WEIGHTS, MAX_WORD, MIN_WORD, STEP,
  WILD_EVERY, WORDS_PER_LEVEL,
} from './config.js';
import { createWell } from './well.js';
import { canForm, isWord, matchPattern, WORDS } from './words.js';

export const EVENT_OVER = 1;
export const EVENT_WORD = 2;
export const EVENT_INVALID = 4;
export const EVENT_LEVEL = 8;

export function createGame(random) {
  const well = createWell();
  const state = {
    tick: 0,
    score: 0,
    best: 0,
    chain: 0,
    chainLetter: '',
    prevWord: '',
    level: 1,
    wordsFound: 0,
    bestWord: '',
    bestWordScore: 0,
    longestChain: 0,
    drops: 0,
    fallIn: FALL_FIRST_SECONDS,
    fallEvery: FALL_FIRST_SECONDS,
    selected: [],
    current: '',
    message: '',
    messageTick: 0,
    messageGood: true,
    over: false,
    // The next letter to fall, dealt ahead so the player can see it coming.
    nextLetter: '',
    nextWild: false,
    popups: [],
    shakeTick: 0,
  };
  let selectedSet = new Set();

  function dealNext() {
    state.drops += 1;
    const wild = state.drops % WILD_EVERY === 0;
    state.nextLetter = wild ? '*' : random.pickWeighted(LETTER_WEIGHTS);
    state.nextWild = wild;
  }

  function fallInterval() {
    return Math.max(FALL_MIN_SECONDS, FALL_FIRST_SECONDS * Math.pow(FALL_SHRINK, state.level - 1));
  }

  function say(text, good) {
    state.message = text;
    state.messageGood = good;
    state.messageTick = state.tick;
  }

  function popup(text, good) {
    state.popups.push({ text, tick: state.tick, good });
    if (state.popups.length > 6) state.popups.shift();
  }

  // The word's letters pay their values; a wild tile pays the value of the
  // letter it stands for, so a wild Z is worth reaching for.
  function wordScore(word, tiles) {
    let base = 0;
    for (let i = 0; i < word.length; i += 1) {
      base += LETTER_VALUE[word[i]] ?? 1;
    }
    const lengthMult = LENGTH_MULTIPLIER[word.length] ?? 1;
    const chained = state.prevWord !== '' && word[0] === state.prevWord[state.prevWord.length - 1];
    const chain = chained ? Math.min(state.chain + 1, CHAIN_MAX) : 1;
    return { points: Math.round(base * lengthMult * chain), chain, chained };
  }

  function clearSelection() {
    state.selected = [];
    state.current = '';
    selectedSet = new Set();
  }

  function selectTile(tile) {
    if (!tile || selectedSet.has(tile)) return false;
    if (state.selected.length >= MAX_WORD) return false;
    state.selected.push(tile);
    selectedSet.add(tile);
    // A wild tile spells the letter the player needs next: the word bar shows the
    // letter the player typed or clicked for, and the tile remembers it.
    state.current += tile.letter === '*' ? tile.standsFor ?? '?' : tile.letter;
    return true;
  }

  function submit() {
    let word = state.current;
    // A wild tile clicked with the mouse is a '?' in the word: it stands for
    // whichever letter makes a real word out of the pattern.
    if (word.includes('?')) {
      const matched = matchPattern(word.toLowerCase());
      if (!matched) {
        say(`"${word}" matches no word in the Wordwell book.`, false);
        state.shakeTick = state.tick;
        return EVENT_INVALID;
      }
      word = matched.toUpperCase();
    }
    if (word.length < MIN_WORD) {
      say(`Too short — words need ${MIN_WORD} letters or more.`, false);
      state.shakeTick = state.tick;
      return EVENT_INVALID;
    }
    if (!isWord(word.toLowerCase())) {
      say(`"${word}" is not in the Wordwell book.`, false);
      state.shakeTick = state.tick;
      return EVENT_INVALID;
    }
    const tiles = state.selected;
    const { points, chain, chained } = wordScore(word, tiles);
    const emptied = well.remove(tiles);
    const columnBonus = emptied.length * COLUMN_CLEAR_BONUS;
    state.score += points + columnBonus;
    state.wordsFound += 1;
    state.chain = chained ? chain : 1;
    if (state.chain > state.longestChain) state.longestChain = state.chain;
    state.prevWord = word;
    state.chainLetter = word[word.length - 1];
    if (points > state.bestWordScore) {
      state.bestWordScore = points;
      state.bestWord = word;
    }
    const parts = [`${word}  +${points}`];
    if (chained) parts.push(`CHAIN x${chain}!`);
    if (columnBonus > 0) parts.push(`COLUMN CLEAR +${columnBonus}`);
    say(parts.join('  '), true);
    popup(`+${points + columnBonus}`, true);
    clearSelection();
    let event = EVENT_WORD;
    if (state.wordsFound % WORDS_PER_LEVEL === 0) {
      state.level += 1;
      state.fallEvery = fallInterval();
      say(`LEVEL ${state.level} — the letters fall faster!`, true);
      event |= EVENT_LEVEL;
    }
    return event;
  }

  function dropOne() {
    // The column is the lightest one that is not full, so the well fills evenly
    // and the player can always read where the next letter lands.
    const open = [];
    for (let col = 0; col < well.columns.length; col += 1) {
      if (!well.isFull(col)) open.push(col);
    }
    if (open.length === 0) {
      state.over = true;
      return EVENT_OVER;
    }
    let lightest = open[0];
    for (const col of open) {
      if (well.heightOf(col) < well.heightOf(lightest)) lightest = col;
    }
    const near = open.filter((col) => well.heightOf(col) === well.heightOf(lightest));
    const col = near[random.int(near.length)];
    const tile = well.drop(state.nextLetter, col, state.tick, state.nextWild);
    if (!tile) {
      state.over = true;
      return EVENT_OVER;
    }
    dealNext();
    return 0;
  }

  function step() {
    if (state.over) return 0;
    state.tick += 1;
    state.fallIn -= STEP;
    if (state.fallIn <= 0) {
      state.fallIn += state.fallEvery;
      const event = dropOne();
      if (event & EVENT_OVER) return event;
    }
    return 0;
  }

  function reset() {
    for (let col = 0; col < well.columns.length; col += 1) well.columns[col] = [];
    state.tick = 0;
    state.score = 0;
    state.chain = 0;
    state.chainLetter = '';
    state.prevWord = '';
    state.level = 1;
    state.wordsFound = 0;
    state.bestWord = '';
    state.bestWordScore = 0;
    state.longestChain = 0;
    state.drops = 0;
    state.fallIn = FALL_FIRST_SECONDS;
    state.fallEvery = FALL_FIRST_SECONDS;
    state.message = '';
    state.popups = [];
    state.over = false;
    selectedSet = new Set();
    state.selected = [];
    state.current = '';
    dealNext();
    // Open with a few letters already in the well, so the player can spell
    // something within seconds instead of watching an empty well fill.
    for (let i = 0; i < 6; i += 1) dropOne();
    state.fallIn = FALL_FIRST_SECONDS;
  }

  reset();

  return {
    state,
    well,
    step,
    reset,
    submit,
    clearSelection,
    selectTile,
    // Click a tile: select it, or unselect it again if it is the last one picked.
    toggleTile(tile) {
      if (!tile) return;
      if (selectedSet.has(tile)) {
        if (state.selected[state.selected.length - 1] === tile) {
          state.selected.pop();
          selectedSet.delete(tile);
          state.current = state.current.slice(0, -1);
        }
        return;
      }
      selectTile(tile);
    },
    // Type a letter: grab the lowest matching tile still in the well.
    typeLetter(letter) {
      const tile = well.lowestTile(letter, selectedSet);
      if (!tile) return false;
      if (tile.wild) tile.standsFor = letter;
      return selectTile(tile);
    },
    backspace() {
      const tile = state.selected.pop();
      if (!tile) return;
      selectedSet.delete(tile);
      state.current = state.current.slice(0, -1);
    },
    // The best word the well can spell right now, for the autopilot (and the hint).
    findWord() {
      const tiles = well.tiles;
      if (tiles.length < MIN_WORD) return null;
      const letters = {};
      for (const tile of tiles) letters[tile.letter] = (letters[tile.letter] || 0) + 1;
      const wilds = tiles.filter((t) => t.wild).length;
      let best = null;
      for (const word of WORDS) {
        if (word.length < MIN_WORD || word.length > MAX_WORD) continue;
        if (!canForm(word.toUpperCase(), tiles)) continue;
        const chained = state.prevWord !== '' && word[0] === state.prevWord[state.prevWord.length - 1];
        const score = word.length * 10 + (chained ? 20 : 0);
        if (!best || score > best.score) best = { word: word.toUpperCase(), score };
      }
      return best;
    },
    hintLetter() {
      return state.prevWord === '' ? '' : state.prevWord[state.prevWord.length - 1];
    },
  };
}
