#!/usr/bin/env node
/**
 * One-command Blender Cycles lightmap bake:  npm run bake:lightmaps [-- --samples=256]
 *   1. scripts/export-museum-shell.mjs  → <tmp>/museum-bake (shell GLB, scene, lights, props)
 *   2. scripts/bake_lightmaps.py in Blender, or in a Python that has the `bpy` module
 *   3. verifies every file listed by public/assets/baked/bake-manifest.json
 * With neither it exits cleanly with install instructions (the committed bake, or the
 * procedural Architectural GI, stays in use).
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { blenderCommand, findBaker } from './lib/blender.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORK = path.join(os.tmpdir(), 'museum-bake');
const BAKER = path.join(ROOT, 'scripts', 'bake_lightmaps.py');
const BAKED = path.join(ROOT, 'public', 'assets', 'baked');
const passArgs = process.argv.slice(2);

const baker = findBaker();
const { blender, bpy } = baker;
if (!blender && !bpy) {
  console.log('Blender was not found, so nothing was baked (the museum keeps its current lighting).');
  console.log('Install Blender 4.2 or newer, then re-run `npm run bake:lightmaps`:');
  console.log('  macOS:   brew install --cask blender');
  console.log('  Windows: winget install BlenderFoundation.Blender');
  console.log('  Linux:   sudo snap install blender --classic   (or set BLENDER_PATH=/path/to/blender)');
  console.log('  Headless: pip install bpy, then BPY_PYTHON=/path/to/python npm run bake:lightmaps');
  process.exit(0);
}

mkdirSync(WORK, { recursive: true });
console.log(`▶ Exporting the static shell, props and light rig (${WORK})`);
run(process.execPath, [path.join(ROOT, 'scripts', 'export-museum-shell.mjs'), `--out-dir=${WORK}`]);

console.log(`▶ Baking with ${blender || bpy}`);
console.log('  Quick preview: npm run bake:lightmaps -- --samples=8 --resolution=1024');
console.log('  Interrupted? Re-run the same command with --resume to keep the finished light passes.');
run(...blenderCommand(baker, BAKER, [`--input-dir=${WORK}`, ...passArgs]));

const manifest = JSON.parse(readFileSync(path.join(BAKED, 'bake-manifest.json'), 'utf8'));
const files = [manifest.uvs, ...Object.values(manifest.groups).flatMap((g) => g.layers.map((l) => l.file))];
const missing = files.filter((f) => !existsSync(path.join(BAKED, f)) || statSync(path.join(BAKED, f)).size === 0);
if (manifest.status !== 'baked' || missing.length) {
  console.error(`✖ Bake incomplete. Missing: ${missing.join(', ') || 'status != baked'}`);
  process.exit(1);
}
run(process.execPath, [path.join(ROOT, 'scripts', 'build-boot-assets.mjs')]);
console.log('✔ Baked GI ready:');
files.forEach((f) => console.log(`  public/assets/baked/${f}  (${(statSync(path.join(BAKED, f)).size / 1024).toFixed(0)} KB)`));
