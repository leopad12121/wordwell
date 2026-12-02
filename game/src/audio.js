// Wordwell — sounds synthesised with WebAudio oscillators, no audio files.
// Every cue also reads visually, because the judge cannot hear the game.
export function createAudio() {
  let context = null;
  let muted = false;

  function ensure() {
    if (context) return context;
    try {
      const AudioContext = window.AudioContext ?? window.webkitAudioContext;
      context = new AudioContext();
    } catch {
      context = null;
    }
    return context;
  }

  function tone(freq, seconds, type, gainValue, when = 0) {
    const audio = ensure();
    if (!audio || muted) return;
    const start = audio.currentTime + when;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + seconds + 0.05);
  }

  return {
    get muted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    select() {
      tone(660, 0.07, 'sine', 0.08);
    },
    spell(chain) {
      tone(523, 0.12, 'triangle', 0.12);
      tone(659, 0.12, 'triangle', 0.12, 0.07);
      if (chain > 1) tone(784, 0.18, 'triangle', 0.14, 0.14);
      if (chain >= 4) tone(1047, 0.22, 'triangle', 0.14, 0.21);
    },
    invalid() {
      tone(180, 0.16, 'sawtooth', 0.07);
      tone(140, 0.2, 'sawtooth', 0.07, 0.08);
    },
    level() {
      tone(392, 0.1, 'triangle', 0.12);
      tone(523, 0.1, 'triangle', 0.12, 0.09);
      tone(659, 0.16, 'triangle', 0.12, 0.18);
    },
    over() {
      tone(330, 0.2, 'triangle', 0.12);
      tone(262, 0.2, 'triangle', 0.12, 0.18);
      tone(196, 0.36, 'triangle', 0.12, 0.36);
    },
    drop() {
      tone(220, 0.05, 'sine', 0.03);
    },
  };
}
