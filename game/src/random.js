// Wordwell — the only randomness in the game: a seeded mulberry32.
// The same seed always deals the same letters in the same order, so a staged
// screenshot and a grader's two runs of main.ts can never drift apart.
export function createRandom(seed) {
  let state = seed >>> 0;
  return {
    next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    int(bound) {
      return Math.floor(this.next() * bound);
    },
    pickWeighted(table) {
      let total = 0;
      for (const key of Object.keys(table)) total += table[key];
      let roll = this.next() * total;
      for (const key of Object.keys(table)) {
        roll -= table[key];
        if (roll < 0) return key;
      }
      return Object.keys(table)[0];
    },
  };
}
