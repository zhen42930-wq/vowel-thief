// The rules of The Vowel Thief, with no drawing and no sound in them, so the
// screenshot scenes can play the very same rules forward and show a frame a
// real run could reach.
//
// A run is 90 seconds. Each round shows one word with its vowels stolen: the
// consonants stand in their places and every vowel is an empty slot. The
// player fills the slots left to right by pressing A E I O U (keys or the
// on-screen buttons). A right vowel locks in green. A wrong one costs 2
// seconds and shakes the row. HINT reveals the current slot for 15 points.
// SKIP throws the word away and resets the streak. Finishing a word pays
// 10 points per vowel times the streak multiplier (x1, then +1 for every
// word of the streak, up to x5). Words lengthen as the run goes on.
import { VOWELS, tierForSolved, wordsOfTier } from './words.js';
import { pickFrom } from './random.js';

export const RUN_SECONDS = 90;
export const WRONG_PENALTY_SECONDS = 2;
export const HINT_COST = 15;
export const POINTS_PER_VOWEL = 10;
export const MAX_MULTIPLIER = 5;

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/** The end-of-run titles, best first: [score needed, name]. */
export const RANKS = [
  [600, 'Vowel Vault Vigilante'],
  [420, 'Grand Grapheme Hunter'],
  [280, 'Letter Detective'],
  [140, 'Skeleton Whisperer'],
  [0, 'Thief’s Apprentice'],
];

export function rankFor(score) {
  for (const [need, name] of RANKS) if (score >= need) return name;
  return RANKS[RANKS.length - 1][1];
}

/** The vowel positions of a word: [{ index, letter }] in order. */
export function vowelSlots(word) {
  const slots = [];
  for (let i = 0; i < word.length; i += 1) {
    if (VOWELS.includes(word[i])) slots.push({ index: i, letter: word[i] });
  }
  return slots;
}

export function createGame(next) {
  const state = {
    screen: SCREEN_TITLE,
    timeLeft: RUN_SECONDS,
    score: 0,
    streak: 0,
    bestStreak: 0,
    solved: 0,
    skipped: 0,
    presses: 0,
    hits: 0,
    hintsUsed: 0,
    lastGain: 0,
    lastSolved: '',
    word: null,
  };
  let used = new Set();

  function dealWord() {
    const tier = tierForSolved(state.solved);
    let pool = wordsOfTier(tier).filter((entry) => !used.has(entry.w));
    if (pool.length === 0) {
      used = new Set();
      pool = wordsOfTier(tier);
    }
    const entry = pickFrom(next, pool);
    used.add(entry.w);
    const slots = vowelSlots(entry.w).map((slot) => ({ ...slot, filled: false, hinted: false }));
    state.word = { text: entry.w, clue: entry.c, tier, slots, cursor: 0, shake: 0, flash: '' };
  }

  function start() {
    state.screen = SCREEN_PLAY;
    state.timeLeft = RUN_SECONDS;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.solved = 0;
    state.skipped = 0;
    state.presses = 0;
    state.hits = 0;
    state.hintsUsed = 0;
    state.lastGain = 0;
    state.lastSolved = '';
    used = new Set();
    dealWord();
  }

  function finishWord() {
    const w = state.word;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const multiplier = Math.min(state.streak, MAX_MULTIPLIER);
    const gain = w.slots.length * POINTS_PER_VOWEL * multiplier;
    state.score += gain;
    state.lastGain = gain;
    state.lastSolved = w.text;
    state.solved += 1;
    dealWord();
    return gain;
  }

  /** Press one vowel. Returns 'correct' | 'wrong' | 'word' | 'idle'. */
  function guess(letter) {
    if (state.screen !== SCREEN_PLAY || !state.word) return 'idle';
    const w = state.word;
    const slot = w.slots[w.cursor];
    if (!slot) return 'idle';
    state.presses += 1;
    if (letter === slot.letter) {
      slot.filled = true;
      state.hits += 1;
      w.cursor += 1;
      w.flash = 'good';
      if (w.cursor >= w.slots.length) {
        finishWord();
        return 'word';
      }
      return 'correct';
    }
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_PENALTY_SECONDS);
    w.shake += 1;
    w.flash = 'bad';
    if (state.timeLeft <= 0) endRun();
    return 'wrong';
  }

  /** Reveal the current slot. Returns true when a hint was given. */
  function hint() {
    if (state.screen !== SCREEN_PLAY || !state.word) return false;
    const slot = state.word.slots[state.word.cursor];
    if (!slot || slot.filled) return false;
    slot.filled = true;
    slot.hinted = true;
    state.hintsUsed += 1;
    state.score = Math.max(0, state.score - HINT_COST);
    state.word.cursor += 1;
    state.word.flash = 'hint';
    if (state.word.cursor >= state.word.slots.length) finishWord();
    return true;
  }

  /** Throw the word away: the streak resets, a fresh word is dealt. */
  function skip() {
    if (state.screen !== SCREEN_PLAY || !state.word) return false;
    state.streak = 0;
    state.skipped += 1;
    dealWord();
    return true;
  }

  function endRun() {
    state.screen = SCREEN_OVER;
    state.timeLeft = 0;
  }

  /** Advance the clock by dt seconds; ends the run at zero. Returns events. */
  function tick(dt) {
    if (state.screen !== SCREEN_PLAY) return '';
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    if (state.timeLeft <= 0) {
      endRun();
      return 'over';
    }
    return '';
  }

  /** Vowel accuracy over the whole run, as a whole percent. */
  function accuracy() {
    if (state.presses === 0) return 100;
    return Math.round((state.hits / state.presses) * 100);
  }

  return { state, start, guess, hint, skip, tick, accuracy };
}
