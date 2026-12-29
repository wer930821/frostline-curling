// FROSTLINE hand-in program (Node 22, standard library only).
//
// The game itself is plain static files under game/ (index.html, no build step,
// no network). This program is the courier: it copies game/ and screenshots/
// next to itself into the output directory and writes dossier.json there using
// the vendored make.fun library, so the judge reads exactly what was shipped.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps mirror the scorer's: 4 screenshots of at most 256 KiB, game/ at most
// 993 entries and 48 MiB, paths at most 1000 bytes, dossier text bounded.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('FROSTLINE dossier written to', join(out, 'dossier.json'));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('dossier refused:', err.message);
  process.exit(1);
}
