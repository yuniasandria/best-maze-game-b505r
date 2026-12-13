// Lanterndeep hand-in: copies game/ and screenshots/ to the output
// directory and writes dossier.json with the kit's buildDossier.
// Runs on Node 22, standard library only. In the grader the repository
// is read-only at /bot, the working directory is /, and output goes to
// /output; outside the grader MAKEFUN_OUTPUT_DIR stands in for /output.
// NOTE: vendor/makefun-game.ts is the kit's copy, unchanged (added at
// the kit step); this file only imports buildDossier from it.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const gameDir = join(repoDir, 'game');
const shotsDir = join(repoDir, 'screenshots');

mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, 'game'), { recursive: true });
cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json), as in the kit starter:
// buildDossier reads game/ and screenshots/ under the output directory
// and returns the bytes to write to dossier.json beside them.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
console.log('Lanterndeep handed in: game/, screenshots/, dossier.json -> ' + outDir);
