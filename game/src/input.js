// Wordwell — keyboard and mouse input, reduced to actions the game loop reads.
// The game polls takeActions() once a frame; a key held down does not repeat an
// action, because keydown repeats are ignored while the key is already down.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_MUTE = 4;

export function createInput(canvas, onTileClick) {
  let actions = 0;
  const down = new Set();
  const typed = [];

  function onKeyDown(event) {
    if (event.repeat) return;
    const key = event.key;
    if (key === 'Enter' || key === ' ') {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (key === 'Escape' || key === 'p' || key === 'P') {
      actions |= ACTION_PAUSE;
    } else if (key === 'm' || key === 'M') {
      actions |= ACTION_MUTE;
    } else if (key === 'Backspace') {
      typed.push({ kind: 'backspace' });
      event.preventDefault();
    } else if (/^[a-zA-Z]$/.test(key)) {
      typed.push({ kind: 'letter', letter: key.toUpperCase() });
    }
    down.add(key);
  }

  function onKeyUp(event) {
    down.delete(event.key);
  }

  function onClick(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    onTileClick((event.clientX - rect.left) * scaleX, (event.clientY - rect.top) * scaleY);
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  canvas.addEventListener('click', onClick);

  return {
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    takeTyped() {
      return typed.splice(0, typed.length);
    },
  };
}
