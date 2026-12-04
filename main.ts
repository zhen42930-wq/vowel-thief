// The hand-in program for The Vowel Thief (Node 22, standard library only).
//
// The game itself is the static app in game/ beside this file: plain files a
// desktop browser opens offline, no build step, no network. This program
// hands it in the make.fun way: it copies game/ and screenshots/ into the
// output directory and writes dossier.json there with buildDossier from the
// vendored house library (vendor/makefun-game.ts, copied unchanged from the
// bounty kit, because the gate rebuilds the dossier with the same library
// and compares the two byte for byte).
//
// In the grader the output directory is /output; anywhere else,
// MAKEFUN_OUTPUT_DIR names it instead:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own caps for this bounty, as the kit's starter sets them: the
// dossier text is capped at 160 KiB, screenshots at 4 files of 256 KiB,
// game/ at 993 entries and 48 MiB with no path over 1,000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(repoDir, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoDir, 'screenshots'))) {
  cpSync(join(repoDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`main.ts: wrote ${join(outDir, 'dossier.json')} (${Buffer.byteLength(dossier)} bytes)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader keeps a run's output from the entrant, so this local run is
  // where a refusal has to be read: it names the file and the cap it broke.
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
