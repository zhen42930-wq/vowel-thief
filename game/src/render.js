// Drawing, and only drawing: render(state) rebuilds the page for the state
// the rules are in. Everything is DOM and CSS, so tiles can shake, pop and
// glow with classes, and the text stays real text a screenshot can read.
//
// The page is one column: a header (title, score, streak, clock bar), the
// play card (clue, letter tiles, feedback line, the five vowel buttons, the
// HINT and SKIP buttons), and one overlay at a time: the title screen with
// the full how-to-play, or the end screen with the run's story.
import { HINT_COST, MAX_MULTIPLIER, RUN_SECONDS, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, rankFor } from './state.js';
import { VOWELS } from './words.js';

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function createRenderer(root) {
  root.innerHTML = '';

  const header = el('header', 'hud');
  const brand = el('div', 'brand', '🕵️ THE VOWEL THIEF');
  const stats = el('div', 'stats');
  const scoreBox = el('div', 'stat');
  const scoreVal = el('b', '', '0');
  scoreBox.append(el('span', 'stat-label', 'SCORE'), scoreVal);
  const streakBox = el('div', 'stat');
  const streakVal = el('b', '', '—');
  streakBox.append(el('span', 'stat-label', 'STREAK'), streakVal);
  const clockBox = el('div', 'stat');
  const clockVal = el('b', '', String(RUN_SECONDS));
  clockBox.append(el('span', 'stat-label', 'TIME'), clockVal);
  stats.append(scoreBox, streakBox, clockBox);
  const clockBar = el('div', 'clockbar');
  const clockFill = el('div', 'clockfill');
  clockBar.append(clockFill);
  header.append(brand, stats, clockBar);

  const card = el('main', 'card');
  const clue = el('p', 'clue', '');
  const tiles = el('div', 'tiles');
  const feedback = el('p', 'feedback', '');
  const pad = el('div', 'pad');
  const padButtons = {};
  for (const v of VOWELS) {
    const b = el('button', 'vowel', v);
    b.type = 'button';
    b.dataset.vowel = v;
    b.append(el('small', 'key-hint', 'key ' + v));
    pad.append(b);
    padButtons[v] = b;
  }
  const tools = el('div', 'tools');
  const hintBtn = el('button', 'tool', `💡 HINT  −${HINT_COST} pts  (H)`);
  hintBtn.type = 'button';
  const skipBtn = el('button', 'tool', '⏭ SKIP WORD  (S)');
  skipBtn.type = 'button';
  tools.append(hintBtn, skipBtn);
  card.append(clue, tiles, feedback, pad, tools);

  const titleScreen = buildTitle();
  const overScreen = buildOver();
  root.append(header, card, titleScreen.overlay, overScreen.overlay);

  function buildTitle() {
    const overlay = el('section', 'overlay');
    const panel = el('div', 'panel');
    panel.append(el('h1', '', '🕵️ The Vowel Thief'));
    panel.append(el('p', 'lede', 'A thief slipped into the dictionary last night and stole every single vowel. The words are skeletons now — B_N_N_ could be anyone. You have 90 seconds to put the vowels back.'));
    const rules = el('ul', 'rules');
    for (const line of [
      '👀 Read the clue, then rebuild the word tile by tile.',
      '⌨️ Press A E I O U — or tap the big buttons — to fill the glowing slot.',
      '✅ A right vowel locks in green. ❌ A wrong one costs 2 seconds!',
      '🔥 Finish words in a row to grow your streak: points are ×1, ×2 … up to ×5.',
      `💡 HINT reveals one vowel for ${HINT_COST} points. ⏭ SKIP drops the word and resets the streak.`,
      '🔤 Words get longer the more you solve. How many can you save?',
    ]) rules.append(el('li', '', line));
    const go = el('button', 'go', '▶  START THE HUNT  (Enter)');
    go.type = 'button';
    panel.append(rules, go);
    overlay.append(panel);
    return { overlay, go };
  }

  function buildOver() {
    const overlay = el('section', 'overlay hidden');
    const panel = el('div', 'panel');
    panel.append(el('h1', '', '⏰ Time’s up!'));
    const rank = el('p', 'rank', '');
    const lines = el('ul', 'rules endstats');
    const again = el('button', 'go', '↻  HUNT AGAIN  (Enter)');
    again.type = 'button';
    panel.append(rank, lines, again);
    overlay.append(panel);
    return { overlay, rank, lines, again };
  }

  function renderTiles(state) {
    tiles.innerHTML = '';
    const w = state.word;
    if (!w) return;
    const byIndex = new Map(w.slots.map((s) => [s.index, s]));
    [...w.text].forEach((ch, i) => {
      const slot = byIndex.get(i);
      if (!slot) {
        tiles.append(el('span', 'tile consonant', ch));
        return;
      }
      const filled = slot.filled;
      const isCurrent = w.slots[w.cursor] === slot;
      const cls = 'tile vowel-slot' + (filled ? (slot.hinted ? ' hinted' : ' filled') : '') + (!filled && isCurrent ? ' current' : '');
      tiles.append(el('span', cls, filled ? slot.letter : ''));
    });
    if (w.shake) {
      tiles.classList.remove('shake');
      void tiles.offsetWidth;
      tiles.classList.add('shake');
    }
  }

  function render(state, message) {
    scoreVal.textContent = String(state.score);
    streakVal.textContent = state.streak > 0 ? `🔥 ${state.streak}  (×${Math.min(state.streak + 1, MAX_MULTIPLIER)} next)` : '—';
    clockVal.textContent = String(Math.ceil(state.timeLeft));
    clockFill.style.width = `${(state.timeLeft / RUN_SECONDS) * 100}%`;
    clockFill.classList.toggle('low', state.timeLeft <= 10 && state.screen === SCREEN_PLAY);

    const playing = state.screen === SCREEN_PLAY;
    card.classList.toggle('dim', !playing);
    if (state.word) {
      clue.textContent = playing || state.screen === SCREEN_OVER ? `Clue: ${state.word.clue}` : '';
      renderTiles(state);
    }
    feedback.textContent = message || '';
    for (const v of VOWELS) padButtons[v].disabled = !playing;
    hintBtn.disabled = !playing;
    skipBtn.disabled = !playing;

    titleScreen.overlay.classList.toggle('hidden', state.screen !== SCREEN_TITLE);
    overScreen.overlay.classList.toggle('hidden', state.screen !== SCREEN_OVER);
    if (state.screen === SCREEN_OVER) {
      overScreen.rank.textContent = `🏆 Rank: ${rankFor(state.score)} — ${state.score} points`;
      overScreen.lines.innerHTML = '';
      const acc = state.presses === 0 ? 100 : Math.round((state.hits / state.presses) * 100);
      for (const line of [
        `🧩 Words rebuilt: ${state.solved}`,
        `🎯 Vowel accuracy: ${acc}%  (${state.hits}/${state.presses} presses)`,
        `🔥 Best streak: ${state.bestStreak} word${state.bestStreak === 1 ? '' : 's'} in a row`,
        `💡 Hints used: ${state.hintsUsed}   ⏭ Words skipped: ${state.skipped}`,
        state.solved > 0 ? 'The thief is still out there. One more hunt?' : 'No words saved this time — the thief sends his regards.',
      ]) overScreen.lines.append(el('li', '', line));
    }
  }

  return { render, padButtons, hintBtn, skipBtn, startBtn: titleScreen.go, againBtn: overScreen.again };
}
