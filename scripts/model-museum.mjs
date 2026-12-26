#!/usr/bin/env node
/**
 * Rebuilds what the museum gets from Blender besides its light:  npm run model:museum [-- artifacts | surfaces]
 *   artifacts  scripts/blender/make_artifacts.py → public/assets/models/career_objects.glb (Draco)
 *   surfaces   scripts/blender/make_surfaces.py  → public/assets/textures/<finish>
 * Then writes the small copies (assets:boot). Needs Blender or `pip install bpy` (BPY_PYTHON).
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { blenderCommand, findBaker } from './lib/blender.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPTS = path.join(ROOT, 'scripts', 'blender');
const OUT = path.join(ROOT, 'public', 'assets', 'models', 'career_objects.glb');
/** Fetched by npx when needed: a tool of the workshop, not a dependency of the site. */
const COMPRESS = ['--yes', '@gltf-transform/cli@4', 'draco'];
const PRECISION = ['--quantize-position', '14', '--quantize-normal', '9', '--quantize-texcoord', '10', '--quantize-color', '8'];

function run(cmd, args) {
  const { status } = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' });
  if (status !== 0) process.exit(status || 1);
}

const baker = findBaker();
if (!baker.blender && !baker.bpy) {
  console.log('Blender was not found: the committed objects and finishes stay in use (see README, "Blender").');
  process.exit(0);
}
const wanted = process.argv.slice(2);
const wants = (part) => !wanted.length || wanted.includes(part);

if (wants('surfaces')) run(...blenderCommand(baker, path.join(SCRIPTS, 'make_surfaces.py')));
if (wants('artifacts')) {
  const raw = path.join(mkdtempSync(path.join(os.tmpdir(), 'museum-objects-')), 'raw.glb');
  run(...blenderCommand(baker, path.join(SCRIPTS, 'make_artifacts.py'), [`--out=${raw}`]));
  run('npx', [...COMPRESS, raw, OUT, ...PRECISION]);
}
run(process.execPath, [path.join(ROOT, 'scripts', 'build-boot-assets.mjs')]);
