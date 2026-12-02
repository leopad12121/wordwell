// Wordwell — the well: a grid of letter tiles that letters rain into.
// A tile is { letter, col, row, born, wild }: born is the tick it landed, so the
// renderer can animate its fall without any wall-clock time. Gravity is instant in
// the rules (a tile's row is its resting row the moment it lands) and the picture
// catches up over a few ticks.
import { COLS, ROWS } from './config.js';

export function createWell() {
  // columns[col] is the stack of tiles in that column, bottom-first.
  const columns = Array.from({ length: COLS }, () => []);
  return {
    columns,
    get tiles() {
      const all = [];
      for (let col = 0; col < COLS; col += 1) {
        for (let row = 0; row < columns[col].length; row += 1) all.push(columns[col][row]);
      }
      return all;
    },
    get count() {
      return columns.reduce((sum, stack) => sum + stack.length, 0);
    },
    heightOf(col) {
      return columns[col].length;
    },
    isFull(col) {
      return columns[col].length >= ROWS;
    },
    // Drop a letter into a column. Returns the tile, or null when the column is full.
    drop(letter, col, tick, wild) {
      if (this.isFull(col)) return null;
      const tile = { letter, col, row: columns[col].length, born: tick, wild: !!wild };
      columns[col].push(tile);
      return tile;
    },
    // Remove the given tiles and let everything above them fall: rows are just stack
    // positions, so removing from the stack is the gravity. Returns the columns that
    // were emptied completely, for the column-clear bonus.
    remove(tiles) {
      const gone = new Set(tiles);
      const emptied = [];
      for (let col = 0; col < COLS; col += 1) {
        const before = columns[col].length;
        columns[col] = columns[col].filter((tile) => !gone.has(tile));
        for (let row = 0; row < columns[col].length; row += 1) columns[col][row].row = row;
        if (before > 0 && columns[col].length === 0) emptied.push(col);
      }
      return emptied;
    },
    // The lowest unselected tile of a letter (or a wild tile) — what a typed letter grabs.
    lowestTile(letter, selected) {
      const pool = this.tiles.filter((t) => !selected.has(t));
      const exact = pool.filter((t) => t.letter === letter);
      const pick = exact.length > 0 ? exact : pool.filter((t) => t.wild);
      if (pick.length === 0) return null;
      pick.sort((a, b) => b.row - a.row || a.col - b.col);
      return pick[0];
    },
  };
}
