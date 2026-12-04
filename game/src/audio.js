// Sound, from nothing but oscillators: no audio files, no network. A correct
// vowel is a bright blip, a wrong one a low buzz, a finished word a little
// three-note climb, and the last ten seconds tick. The context opens lazily on
// the first sound a real player earns, because browsers keep audio locked
// until a person has pressed something.
export function createAudio() {
  let ctx = null;

  function open() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      ctx = null;
    }
    return ctx;
  }

  function tone(freq, at, dur, type, gain) {
    const ac = open();
    if (!ac) return;
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const start = ac.currentTime + at;
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(gain, start + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(amp).connect(ac.destination);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }

  return {
    correct() { tone(660, 0, 0.09, 'sine', 0.16); tone(990, 0.05, 0.1, 'sine', 0.12); },
    wrong() { tone(140, 0, 0.16, 'sawtooth', 0.07); },
    hint() { tone(440, 0, 0.1, 'triangle', 0.12); },
    skip() { tone(300, 0, 0.08, 'triangle', 0.1); tone(220, 0.06, 0.1, 'triangle', 0.1); },
    word() { tone(523, 0, 0.1, 'sine', 0.15); tone(659, 0.07, 0.1, 'sine', 0.15); tone(784, 0.14, 0.16, 'sine', 0.16); },
    over() { tone(392, 0, 0.14, 'sine', 0.14); tone(330, 0.13, 0.14, 'sine', 0.14); tone(262, 0.26, 0.3, 'sine', 0.15); },
    tick() { tone(1200, 0, 0.04, 'square', 0.05); },
  };
}
