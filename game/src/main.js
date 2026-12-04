// Boot, the clock loop, and the wiring between the rules (state.js), the
// drawing (render.js), the keys and buttons (input.js) and the sounds
// (audio.js). Feedback lines live here: the rules say what happened, this
// file says how it reads and sounds.
//
// ?shot=start|play|streak|end with &seed=N stages a screenshot scene instead
// of the live game: it plays the rules forward to a real frame, paints it,
// and sets window.__shotReady. ?seed=N alone fixes a live run's word order.
import { createRandom } from './random.js';
import { createGame, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './state.js';
import { createRenderer } from './render.js';
import { createInput } from './input.js';
import { createAudio } from './audio.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const root = document.getElementById('app');
const status = document.getElementById('status');
const game = createGame(createRandom(seed));
const view = createRenderer(root);
const audio = createAudio();
let message = '';
let lastTickSecond = -1;

function announce(text) {
  status.textContent = text;
}

function paint() {
  view.render(game.state, message);
}

function setMessage(text) {
  message = text;
  announce(text);
}

function onGuess(letter) {
  const result = game.guess(letter);
  if (result === 'correct') {
    setMessage('Locked in! 🔓');
    audio.correct();
  } else if (result === 'wrong') {
    setMessage('Ouch — wrong vowel, −2 seconds!');
    audio.wrong();
  } else if (result === 'word') {
    setMessage(`${game.state.lastSolved}! +${game.state.lastGain} points 🎉`);
    audio.word();
  }
  paint();
}

function onHint() {
  if (game.hint()) {
    setMessage('The thief drops a vowel… for a price. 💡');
    audio.hint();
    paint();
  }
}

function onSkip() {
  if (game.skip()) {
    setMessage('Word skipped — the streak is gone. ⏭');
    audio.skip();
    paint();
  }
}

function onConfirm() {
  if (game.state.screen === SCREEN_TITLE || game.state.screen === SCREEN_OVER) {
    game.start();
    setMessage('Rebuild the word before the clock runs out!');
    lastTickSecond = -1;
    paint();
  }
}

if (shot) {
  const scene = stageShot(shot, game);
  message = scene.message;
  let painted = 0;
  const paintShot = () => {
    paint();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paintShot);
    else window.__shotReady = true;
  };
  requestAnimationFrame(paintShot);
} else {
  const input = createInput({ guess: onGuess, hint: onHint, skip: onSkip, confirm: onConfirm });
  void input;
  for (const v of Object.keys(view.padButtons)) {
    view.padButtons[v].addEventListener('click', () => onGuess(v));
  }
  view.hintBtn.addEventListener('click', onHint);
  view.skipBtn.addEventListener('click', onSkip);
  view.startBtn.addEventListener('click', onConfirm);
  view.againBtn.addEventListener('click', onConfirm);

  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    if (game.state.screen === SCREEN_PLAY) {
      const event = game.tick(dt);
      const whole = Math.ceil(game.state.timeLeft);
      if (whole !== lastTickSecond) {
        lastTickSecond = whole;
        if (whole <= 10 && whole > 0) audio.tick();
        paint();
      }
      if (event === 'over') {
        setMessage('');
        announce(`Time up. Score ${game.state.score}.`);
        audio.over();
        paint();
      }
    }
  }
  announce('The Vowel Thief. Press Enter to start the hunt.');
  paint();
  requestAnimationFrame(frame);
}
