// Input: the keyboard and the mouse say the same things. A E I O U guess a
// vowel, H asks for a hint, S skips the word, Enter starts or restarts a run.
// The on-screen vowel buttons, HINT and SKIP buttons and the overlays' big
// buttons are wired to the same handlers in main.js, so a mouse player and a
// keyboard player play the identical game.
import { VOWELS } from './words.js';

export function createInput(handlers) {
  function onKey(event) {
    if (event.repeat) return;
    const key = event.key.toUpperCase();
    if (VOWELS.includes(key)) {
      handlers.guess(key);
      event.preventDefault();
    } else if (key === 'H') {
      handlers.hint();
      event.preventDefault();
    } else if (key === 'S') {
      handlers.skip();
      event.preventDefault();
    } else if (key === 'ENTER' || key === ' ') {
      handlers.confirm();
      event.preventDefault();
    }
  }
  window.addEventListener('keydown', onKey);
  return {
    destroy() { window.removeEventListener('keydown', onKey); },
  };
}
