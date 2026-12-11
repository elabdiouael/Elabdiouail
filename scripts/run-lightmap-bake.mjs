#!/usr/bin/env node
/**
 * One-command Blender Cycles lightmap bake:  npm run bake:lightmaps [-- --samples=256]
 *   1. node scripts/export-museum-shell.mjs  → /tmp/museum-shell-raw.glb + bake-lights.json
 *   2. blender --background --python scripts/bake_lightmaps.py -- <args>
 *   3. verifies public/assets/baked/{bake-manifest.json, museum-shell-baked.glb, lightmaps/*}
 * Without Blender it exits cleanly with install instructions (the app keeps using
 * the procedural Architectural GI fallback).
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TMP = process.platform === 'win32' ? os.tmpdir() : '/tmp';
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

function run(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) {
    console.error(`\n✖ ${path.basename(cmd)} exited with code ${r.status}`);
    process.exit(r.status || 1);
  }
}

const blender = findBlender();
if (!blender) {
  console.log('Blender was not found, so no lightmaps were baked (the museum keeps its real-time Architectural GI).');
  console.log('Install Blender 4.x, then re-run `npm run bake:lightmaps`:');
  console.log('  macOS:   brew install --cask blender');
  console.log('  Windows: winget install BlenderFoundation.Blender');
  console.log('  Linux:   sudo snap install blender --classic   (or set BLENDER_PATH=/path/to/blender)');
  process.exit(0);
}

console.log(`▶ Exporting the static shell + light rig (${TMP})`);
run(process.execPath, [path.join(ROOT, 'scripts', 'export-museum-shell.mjs'), `--out-dir=${TMP}`]);

console.log(`▶ Baking with ${blender}`);
console.log('  Cycles path tracing takes ~5–15 min on a GPU and 20–60 min on a CPU (128 spp).');
console.log('  Quick preview: npm run bake:lightmaps -- --samples=32 --resolution=1024');
console.log('  Keep the PC awake (no sleep). Interrupted? Re-run the same command with --resume to keep finished groups.');
run(blender, [
  // --python-exit-code: a Python error fails the command instead of exiting 0.
  '--background', '--factory-startup', '--python-exit-code', '1', '--python', path.join(ROOT, 'scripts', 'bake_lightmaps.py'), '--',
  `--input=${path.join(TMP, 'museum-shell-raw.glb')}`, `--lights=${path.join(TMP, 'bake-lights.json')}`,
  ...passArgs,
]);

const manifestPath = path.join(BAKED, 'bake-manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const files = [manifest.shell, ...Object.values(manifest.groups).map((g) => g.file)];
const missing = files.filter((f) => !existsSync(path.join(BAKED, f)) || statSync(path.join(BAKED, f)).size === 0);
if (manifest.status !== 'baked' || missing.length) {
  console.error(`✖ Bake incomplete. Missing: ${missing.join(', ') || 'status != baked'}`);
  process.exit(1);
}
// Stamp the shell geometry version this bake belongs to (checked by the runtime).
const { GI_CONFIG } = await import('../src/config/gi.config.js');
manifest.shellVersion = GI_CONFIG.baked.shellVersion;
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log('✔ Baked GI ready:');
files.forEach((f) => console.log(`  public/assets/baked/${f}  (${(statSync(path.join(BAKED, f)).size / 1024).toFixed(0)} KB)`));
console.log('Reload the app: the Esc menu now shows "Lighting: Baked GI".');
