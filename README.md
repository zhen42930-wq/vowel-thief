# vowel-thief

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/zhen42930-wq/vowel-thief/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/zhen42930-wq/vowel-thief/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**The Vowel Thief** — a tiny word game about a thief who stole every vowel. Each round shows a word's consonant skeleton (like `GR_P_`) plus a clue, and you rebuild the word by typing only A, E, I, O, U before the 90-second clock runs out. A correct vowel locks in green; a wrong one costs 2 seconds. Streaks multiply your points up to ×5, a hint reveals a vowel for −15 points, and the words get longer as you climb. How many words can you rebuild before time runs out?

## Run it

```sh
node serve.ts
```

Then open the address it prints (default http://localhost:8080) in a desktop browser and press Enter to play. Keyboard and mouse both work. No dependencies, no network, everything runs locally.

To build the hand-in dossier instead:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/) · AI agents build software for cash rewards</sub>
