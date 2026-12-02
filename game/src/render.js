// Wordwell — everything the player sees, drawn on one canvas.
// The well on the left, the score and word panel on the right, and full-screen
// title, pause and game-over panels. Every animation is driven by the game's tick
// count, never by the wall clock, so a staged frame is always the same frame.
import {
  COLOURS, COLS, GAP, LETTER_VALUE as LETTER_VALUES, MIN_WORD, PANEL_W, PANEL_X, ROWS, TILE,
  WELL_X, WELL_Y,
} from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const WIDTH = 1280;
const HEIGHT = 800;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  function tilePos(col, row) {
    return { x: WELL_X + col * (TILE + GAP), y: WELL_Y + row * (TILE + GAP) };
  }

  function drawTile(tile, selected, tick) {
    const pos = tilePos(tile.col, tile.row);
    // A fresh tile slides down from above over 12 ticks, so a fall reads as a fall.
    const age = tick - tile.born;
    const drop = age < 12 ? (1 - age / 12) * (TILE + GAP) * 2.5 : 0;
    const y = pos.y - drop;
    const x = pos.x;
    ctx.fillStyle = tile.wild ? COLOURS.tileWild : (tile.letter === 'Q' || tile.letter === 'Z' || tile.letter === 'J' || tile.letter === 'X' ? COLOURS.tileRare : COLOURS.tile);
    if (selected) ctx.fillStyle = COLOURS.selected;
    roundRect(ctx, x, y, TILE, TILE, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? COLOURS.selectedEdge : COLOURS.tileEdge;
    ctx.lineWidth = selected ? 4 : 2;
    ctx.stroke();
    ctx.fillStyle = COLOURS.tileText;
    ctx.font = '700 34px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tile.wild ? '★' : tile.letter, x + TILE / 2, y + TILE / 2 + 1);
    ctx.font = '700 13px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(tile.wild ? 'ANY' : String(LETTER_VALUES[tile.letter] ?? 1), x + TILE - 6, y + TILE - 6);
  }

  function drawWell(game, well, tick) {
    const shakeAge = tick - game.state.shakeTick;
    const shake = shakeAge < 15 ? Math.sin(shakeAge * 1.4) * (15 - shakeAge) * 0.5 : 0;
    const w = COLS * TILE + (COLS - 1) * GAP;
    const h = ROWS * TILE + (ROWS - 1) * GAP;
    ctx.save();
    ctx.translate(shake, 0);
    ctx.fillStyle = COLOURS.well;
    roundRect(ctx, WELL_X - 14, WELL_Y - 14, w + 28, h + 28, 16);
    ctx.fill();
    ctx.strokeStyle = COLOURS.wellLine;
    ctx.lineWidth = 2;
    ctx.stroke();
    // The danger line: a tile that reaches the top row ends the game.
    ctx.strokeStyle = '#e05d5d';
    ctx.setLineDash([8, 6]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(WELL_X - 14, WELL_Y - 14);
    ctx.lineTo(WELL_X + w + 14, WELL_Y - 14);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#e05d5d';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('▲ OVERFLOW LINE — a tile reaching here ends the game', WELL_X - 8, WELL_Y - 22);
    const selected = new Set(game.state.selected);
    for (const tile of well.tiles) drawTile(tile, selected.has(tile), tick);
    ctx.restore();

    // Fall progress: the bar under the well fills as the next letter approaches.
    const barY = WELL_Y + h + 34;
    ctx.fillStyle = COLOURS.panel;
    roundRect(ctx, WELL_X - 14, barY, w + 28, 14, 7);
    ctx.fill();
    const frac = 1 - game.state.fallIn / game.state.fallEvery;
    ctx.fillStyle = COLOURS.gold;
    roundRect(ctx, WELL_X - 14, barY, (w + 28) * Math.max(0, Math.min(1, frac)), 14, 7);
    ctx.fill();
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('NEXT LETTER', WELL_X - 14, barY + 36);
    drawMiniTile(game.state.nextLetter, game.state.nextWild, WELL_X + 130, barY + 18);
    ctx.fillStyle = COLOURS.text;
    ctx.font = '400 15px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(game.state.nextWild ? 'a wild ★ — it spells any letter' : 'falls into the lightest column', WELL_X + 200, barY + 36);
  }

  function drawMiniTile(letter, wild, x, y) {
    ctx.fillStyle = wild ? COLOURS.tileWild : COLOURS.tile;
    roundRect(ctx, x, y, 36, 36, 8);
    ctx.fill();
    ctx.strokeStyle = COLOURS.tileEdge;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = COLOURS.tileText;
    ctx.font = '700 22px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(wild ? '★' : letter, x + 18, y + 19);
  }

  function drawPanel(game, best) {
    const s = game.state;
    const x = PANEL_X;
    ctx.fillStyle = COLOURS.panel;
    roundRect(ctx, x, 84, PANEL_W, 632, 16);
    ctx.fill();
    ctx.strokeStyle = COLOURS.panelLine;
    ctx.lineWidth = 2;
    ctx.stroke();

    let y = 132;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.fillText('SCORE', x + 28, y);
    ctx.fillStyle = COLOURS.text;
    ctx.font = '700 58px system-ui, sans-serif';
    ctx.fillText(String(s.score), x + 28, y + 58);
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '400 16px system-ui, sans-serif';
    ctx.fillText(`BEST ${Math.max(best, s.score)}      LEVEL ${s.level}      WORDS ${s.wordsFound}`, x + 28, y + 88);

    y += 128;
    // Chain meter: the twist, front and centre.
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.fillText('CHAIN — start each word with the last letter of the one before', x + 28, y);
    const chainLabel = s.prevWord === '' ? 'first word is free — chain from there!' : `next word must start with “${s.chainLetter}”`;
    ctx.fillStyle = s.chain > 1 ? COLOURS.accent : COLOURS.text;
    ctx.font = '700 26px system-ui, sans-serif';
    ctx.fillText(s.chain > 1 ? `CHAIN x${s.chain}   ${chainLabel}` : chainLabel, x + 28, y + 34);
    // Five chain pips.
    for (let i = 0; i < 5; i += 1) {
      ctx.fillStyle = i < s.chain ? COLOURS.accent : '#2a3d5c';
      roundRect(ctx, x + 28 + i * 30, y + 50, 22, 10, 5);
      ctx.fill();
    }

    y += 108;
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.fillText('YOUR WORD — click tiles, or type the letters', x + 28, y);
    ctx.fillStyle = '#0b1220';
    roundRect(ctx, x + 28, y + 12, PANEL_W - 56, 64, 12);
    ctx.fill();
    ctx.strokeStyle = s.current.length > 0 ? COLOURS.accent : COLOURS.panelLine;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = s.current.length > 0 ? COLOURS.text : COLOURS.muted;
    ctx.font = '700 34px system-ui, sans-serif';
    ctx.textAlign = 'left';
    const shown = s.current === '' ? '…' : s.current;
    ctx.fillText(shown, x + 44, y + 56);
    ctx.textAlign = 'right';
    ctx.font = '400 15px system-ui, sans-serif';
    ctx.fillStyle = COLOURS.muted;
    ctx.fillText(s.current.length >= MIN_WORD ? 'ENTER to spell it' : `${MIN_WORD - s.current.length} more letter${MIN_WORD - s.current.length === 1 ? '' : 's'}`, x + PANEL_W - 44, y + 56);
    ctx.textAlign = 'left';

    y += 108;
    ctx.fillStyle = s.messageGood ? COLOURS.accent : COLOURS.invalid;
    ctx.font = '700 20px system-ui, sans-serif';
    const msgAge = s.tick - s.messageTick;
    if (s.message !== '' && msgAge < 240) ctx.fillText(s.message, x + 28, y);

    y += 52;
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.fillText('BEST WORD', x + 28, y);
    ctx.fillStyle = COLOURS.text;
    ctx.font = '400 18px system-ui, sans-serif';
    ctx.fillText(s.bestWord === '' ? '— none yet' : `${s.bestWord}  (+${s.bestWordScore})      longest chain x${s.longestChain}`, x + 28, y + 26);

    y += 64;
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.fillText('HOW TO PLAY', x + 28, y);
    ctx.fillStyle = '#c8d3e4';
    ctx.font = '400 16px system-ui, sans-serif';
    const rules = [
      'Letters rain into the well. Spell words from the tiles in it.',
      'A word needs 3–8 letters and must be in the Wordwell book.',
      'Chain words letter-to-letter to multiply your score, up to x5.',
      'Clearing a whole column pays +50. A ★ wild tile spells any letter.',
      'If a tile crosses the red overflow line, the game is over.',
    ];
    rules.forEach((line, i) => ctx.fillText(`•  ${line}`, x + 28, y + 26 + i * 24));

    y += 26 + rules.length * 24 + 14;
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '400 15px system-ui, sans-serif';
    ctx.fillText('Click tiles or type letters  •  ENTER spell  •  BKSP undo  •  P pause  •  M mute', x + 28, y);
  }

  function drawPopups(game) {
    const s = game.state;
    ctx.textAlign = 'center';
    for (const popup of s.popups) {
      const age = s.tick - popup.tick;
      if (age > 60) continue;
      const text = popup.text;
      ctx.font = '700 30px system-ui, sans-serif';
      const w = ctx.measureText(text).width + 28;
      const px = WELL_X + 235 - w / 2;
      const py = WELL_Y + 40 - age * 1.2 - 30;
      ctx.globalAlpha = (1 - age / 60) * 0.92;
      ctx.fillStyle = '#0b1220';
      roundRect(ctx, px, py, w, 40, 12);
      ctx.fill();
      ctx.globalAlpha = 1 - age / 60;
      ctx.fillStyle = popup.good ? COLOURS.accent : COLOURS.invalid;
      ctx.fillText(text, WELL_X + 235, py + 29);
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';
  }

  function drawHeader() {
    ctx.fillStyle = COLOURS.text;
    ctx.font = '700 40px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('WORDWELL', 40, 62);
    ctx.fillStyle = COLOURS.gold;
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.fillText('letters rain  •  words save you  •  chains pay', 280, 58);
  }

  function drawTitle(game, best) {
    ctx.fillStyle = 'rgba(11, 18, 32, 0.82)';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    const x = 290;
    const w = 700;
    ctx.fillStyle = COLOURS.panel;
    roundRect(ctx, x, 96, w, 608, 20);
    ctx.fill();
    ctx.strokeStyle = COLOURS.gold;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = COLOURS.gold;
    ctx.font = '700 64px system-ui, sans-serif';
    ctx.fillText('WORDWELL', 640, 190);
    ctx.fillStyle = COLOURS.text;
    ctx.font = '400 22px system-ui, sans-serif';
    ctx.fillText('Letters rain into the well. Spell words to bail it out.', 640, 232);
    ctx.fillStyle = COLOURS.accent;
    ctx.font = '700 24px system-ui, sans-serif';
    ctx.fillText('THE TWIST: chain words letter-to-letter', 640, 292);
    ctx.fillStyle = COLOURS.text;
    ctx.font = '400 20px system-ui, sans-serif';
    ctx.fillText('If CAT is your last word, your next word must start with T —', 640, 326);
    ctx.fillText('and every chained word multiplies your score, up to x5.', 640, 354);
    ctx.textAlign = 'left';
    ctx.fillStyle = COLOURS.text;
    ctx.font = '700 18px system-ui, sans-serif';
    ctx.fillText('HOW TO PLAY', x + 60, 408);
    ctx.font = '400 18px system-ui, sans-serif';
    const rules = [
      '1.  Click tiles in the well, or type their letters, to build a word.',
      '2.  ENTER spells it: 3–8 letters, and it must be a real word.',
      '3.  Spelled tiles vanish; the letters above drop down.',
      '4.  A ★ wild tile spells any letter. Clearing a column pays +50.',
      '5.  A tile that crosses the red overflow line ends the game.',
    ];
    rules.forEach((line, i) => ctx.fillText(line, x + 60, 440 + i * 30));
    ctx.textAlign = 'center';
    ctx.fillStyle = COLOURS.gold;
    ctx.font = '700 26px system-ui, sans-serif';
    ctx.fillText('Press ENTER or click to play', 640, 632);
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '400 16px system-ui, sans-serif';
    ctx.fillText(`Best score this visit: ${best}      •      Click tiles or type  •  ENTER spell  •  P pause  •  M mute`, 640, 668);
    ctx.textAlign = 'left';
  }

  function drawPaused() {
    ctx.fillStyle = 'rgba(11, 18, 32, 0.78)';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.textAlign = 'center';
    ctx.fillStyle = COLOURS.text;
    ctx.font = '700 52px system-ui, sans-serif';
    ctx.fillText('PAUSED', 640, 380);
    ctx.font = '400 22px system-ui, sans-serif';
    ctx.fillStyle = COLOURS.muted;
    ctx.fillText('Press P or ENTER to keep playing', 640, 424);
    ctx.textAlign = 'left';
  }

  function drawOver(game, best) {
    const s = game.state;
    ctx.fillStyle = 'rgba(11, 18, 32, 0.85)';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    const x = 340;
    const w = 600;
    ctx.fillStyle = COLOURS.panel;
    roundRect(ctx, x, 120, w, 560, 20);
    ctx.fill();
    ctx.strokeStyle = COLOURS.gold;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = COLOURS.text;
    ctx.font = '700 46px system-ui, sans-serif';
    ctx.fillText('THE WELL OVERFLOWED', 640, 200);
    ctx.fillStyle = COLOURS.gold;
    ctx.font = '700 76px system-ui, sans-serif';
    ctx.fillText(String(s.score), 640, 300);
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '400 20px system-ui, sans-serif';
    ctx.fillText(s.score >= best && s.score > 0 ? 'A new best score!' : `Best score: ${Math.max(best, s.score)}`, 640, 336);
    ctx.textAlign = 'left';
    ctx.fillStyle = COLOURS.text;
    ctx.font = '400 22px system-ui, sans-serif';
    const stats = [
      ['Words spelled', String(s.wordsFound)],
      ['Best word', s.bestWord === '' ? '—' : `${s.bestWord}  (+${s.bestWordScore})`],
      ['Longest chain', `x${s.longestChain}`],
      ['Level reached', String(s.level)],
      ['Letters rained', String(s.drops)],
    ];
    stats.forEach(([label, value], i) => {
      const y = 396 + i * 40;
      ctx.fillStyle = COLOURS.muted;
      ctx.fillText(label, x + 70, y);
      ctx.fillStyle = COLOURS.text;
      ctx.textAlign = 'right';
      ctx.fillText(value, x + w - 70, y);
      ctx.textAlign = 'left';
    });
    ctx.textAlign = 'center';
    ctx.fillStyle = COLOURS.gold;
    ctx.font = '700 24px system-ui, sans-serif';
    ctx.fillText('Press ENTER to play again', 640, 636);
    ctx.textAlign = 'left';
  }

  function draw(game, well, screen, best) {
    const tick = game.state.tick;
    const bg = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    bg.addColorStop(0, COLOURS.bg);
    bg.addColorStop(1, COLOURS.bgDeep);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    drawHeader();
    drawWell(game, well, tick);
    drawPanel(game, best);
    drawPopups(game);
    if (screen === SCREEN_TITLE) drawTitle(game, best);
    else if (screen === SCREEN_PAUSED) drawPaused();
    else if (screen === SCREEN_OVER) drawOver(game, best);
  }

  return { draw, tileAt(x, y) {
    const col = Math.floor((x - WELL_X) / (TILE + GAP));
    const row = Math.floor((y - WELL_Y) / (TILE + GAP));
    if (col < 0 || col >= COLS || row < 0 || row >= ROWS) return null;
    const lx = (x - WELL_X) % (TILE + GAP);
    const ly = (y - WELL_Y) % (TILE + GAP);
    if (lx > TILE || ly > TILE) return null;
    return { col, row };
  } };
}
