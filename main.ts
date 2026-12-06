// main.ts — hands this entry in: copies game/ and screenshots/ from beside
// this file into the output directory and writes dossier.json there with
// buildDossier from vendor/makefun-game.ts. Standard library only, no
// network, deterministic: two runs write the same bytes.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  process.stderr.write(`main.ts: ${message}\n`);
  process.exit(1);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

for (const name of ['game', 'screenshots']) {
  const src = join(repoRoot, name);
  try {
    cpSync(src, join(outDir, name), { recursive: true });
  } catch (err) {
    fail(`could not copy ${name}/: ${err instanceof Error ? err.message : String(err)}`);
  }
}

let dossier: Uint8Array;
try {
  dossier = buildDossier(outDir, caps);
} catch (err) {
  fail(`buildDossier refused the entry: ${err instanceof Error ? err.message : String(err)}`);
}
writeFileSync(join(outDir, 'dossier.json'), dossier);
process.stdout.write(`wrote ${join(outDir, 'dossier.json')} (${dossier.length} bytes)\n`);
