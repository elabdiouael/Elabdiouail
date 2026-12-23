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
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORK = path.join(os.tmpdir(), 'museum-bake');
const BAKER = path.join(ROOT, 'scripts', 'bake_lightmaps.py');
const BAKED = path.join(ROOT, 'public', 'assets', 'baked');
const passArgs = process.argv.slice(2);

function onPath(cmd) {
  const probe = spawnSync(process.platform === 'win32' ? 'where' : 'which', [cmd], { encoding: 'utf8' });
  return probe.status === 0 ? probe.stdout.split(/\r?\n/)[0].trim() : null;
}

function findBlender() {
  if (process.env.BLENDER_PATH && existsSync(process.env.BLENDER_PATH)) return process.env.BLENDER_PATH;
  const found = onPath('blender');
  if (found) return found;
  const mac = '/Applications/Blender.app/Contents/MacOS/Blender';
  if (existsSync(mac)) return mac;
  const winRoot = 'C:\\Program Files\\Blender Foundation';
  if (process.platform === 'win32' && existsSync(winRoot)) {
    const versions = readdirSync(winRoot).filter((d) => /^Blender/i.test(d)).sort().reverse();
    for (const v of versions) {
      const exe = path.join(winRoot, v, 'blender.exe');
      if (existsSync(exe)) return exe;
    }
  }
  return null;
}

/** Python with the `bpy` module (pip install bpy): BPY_PYTHON, else python3 on the PATH. */
function findBpy() {
  const python = process.env.BPY_PYTHON || onPath('python3') || onPath('python');
  const probe = python && spawnSync(python, ['-c', 'import importlib.util as u; raise SystemExit(0 if u.find_spec("bpy") else 1)']);
  return probe?.status === 0 ? python : null;
}

function run(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) {
    console.error(`\n✖ ${path.basename(cmd)} exited with code ${r.status}`);
    process.exit(r.status || 1);
  }
}

const python = process.env.BPY_PYTHON ? findBpy() : null;
const blender = python ? null : findBlender();
const bpy = python || (blender ? null : findBpy());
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
const args = ['--', `--input-dir=${WORK}`, ...passArgs];
// --python-exit-code: a Python error fails the command instead of exiting 0.
if (blender) run(blender, ['--background', '--factory-startup', '--python-exit-code', '1', '--python', BAKER, ...args]);
else run(bpy, [BAKER, ...args]);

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
