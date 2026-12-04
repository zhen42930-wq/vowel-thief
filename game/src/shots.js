// The screenshot scenes behind ?shot=start|play|streak|end&seed=N. Every
// scene is played forward through the game's own rules from a fresh run on
// the given seed — solving words with real guesses, burning real seconds
// with tick() — so each frame is one a player could truly reach, and the
// same seed always rebuilds the same frame.
import { SCREEN_TITLE, SCREEN_OVER } from './state.js';
import { VOWELS } from './words.js';

/** Press the current slot's true vowel until the word on the table changes. */
function solveCurrentWord(game) {
  const before = game.state.word;
  let guard = 0;
  while (game.state.word === before && guard < 12) {
    const slot = before.slots[before.cursor];
    if (!slot) break;
    game.guess(slot.letter);
    guard += 1;
  }
}

/** Press a vowel that is not the current slot's: a real, costly mistake. */
function missOnce(game) {
  const slot = game.state.word.slots[game.state.word.cursor];
  const wrong = VOWELS.find((v) => v !== slot.letter);
  game.guess(wrong);
}

/**
 * Stage the named scene on `game` and return the feedback line to show.
 * Any name but play, streak or end is the title screen.
 */
export function stageShot(name, game) {
  const state = game.state;
  if (name !== 'play' && name !== 'streak' && name !== 'end') {
    return { screen: SCREEN_TITLE, message: '' };
  }
  game.start();
  if (name === 'play') {
    solveCurrentWord(game);
    game.tick(14);
    const slot = state.word.slots[state.word.cursor];
    game.guess(slot.letter);
    missOnce(game);
    game.tick(6);
    return { screen: state.screen, message: 'Ouch — wrong vowel, −2 seconds!' };
  }
  if (name === 'streak') {
    for (let i = 0; i < 4; i += 1) solveCurrentWord(game);
    game.tick(31);
    const slot = state.word.slots[state.word.cursor];
    game.guess(slot.letter);
    return { screen: state.screen, message: `🔥 Streak ${state.streak} — the next word pays ×5!` };
  }
  // end: a full little run — five words home, one hint, one skip, two misses.
  solveCurrentWord(game);
  missOnce(game);
  solveCurrentWord(game);
  game.hint();
  solveCurrentWord(game);
  game.skip();
  solveCurrentWord(game);
  missOnce(game);
  solveCurrentWord(game);
  game.tick(999);
  return { screen: SCREEN_OVER, message: '' };
}
