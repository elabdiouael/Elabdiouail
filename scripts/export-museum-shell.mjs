#!/usr/bin/env node
/**
 * Exports everything the Cycles lightmap bake needs, from the app's own geometry
 * builders and config (no browser):
 *   museum-shell-raw.glb   shell_* meshes to bake + occ_* occluders (seats, slats, curtains…)
 *   bake-scene.json        groups, shell meshes and scanned-model placements
 *   bake-lights.json       the light rig, split into live-tintable layers
 *   props/*.glb            the scanned models without Draco compression
 * Usage: node scripts/export-museum-shell.mjs [--out-dir=/tmp/museum-bake]
 */
import './lib/register-alias.mjs';
import './lib/file-reader-shim.mjs';
import { mkdirSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { decompressGlb } from './lib/undraco.mjs';

const arg = process.argv.find((a) => a.startsWith('--out-dir='));
const outDir = arg ? arg.split('=')[1] : path.join(process.platform === 'win32' ? os.tmpdir() : '/tmp', 'museum-bake');

const { BAKE_GROUPS } = await import('@/baking/bakeRegistry');
const { buildBakeShell, buildBakeScene } = await import('@/baking/buildBakeShell');
const { buildOccluders, buildBakeProps } = await import('@/baking/buildOccluders');
const { buildBakeLights } = await import('@/baking/bakeLights');
const { exportShellGLB } = await import('@/baking/exportShellGLB');
const { ASSETS_CONFIG } = await import('@/config/assets.config');
const { GI_CONFIG } = await import('@/config/gi.config');

const shell = buildBakeShell();
const occluders = buildOccluders();
const glb = await exportShellGLB(buildBakeScene([...shell, ...occluders]));
const lights = buildBakeLights();
const layout = {
  shellVersion: GI_CONFIG.baked.shellVersion,
  groups: BAKE_GROUPS,
  meshes: Object.fromEntries(shell.map((e) => [e.name, { group: e.group, vertices: e.geometry.attributes.position.count }])),
  props: buildBakeProps(ASSETS_CONFIG),
};

mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, 'museum-shell-raw.glb'), Buffer.from(glb));
writeFileSync(path.join(outDir, 'bake-lights.json'), JSON.stringify(lights, null, 2));
const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
mkdirSync(path.join(outDir, 'props'), { recursive: true });
for (const file of new Set(layout.props.map((p) => p.file))) {
  writeFileSync(path.join(outDir, 'props', path.basename(file)), await decompressGlb(path.join(publicDir, file)));
}
writeFileSync(path.join(outDir, 'bake-scene.json'), JSON.stringify(layout, null, 2));

const count = (list, key) => JSON.stringify(list.reduce((m, l) => ({ ...m, [l[key]]: (m[l[key]] || 0) + 1 }), {}));
console.log(`Shell: ${shell.length} meshes ${count(shell, 'group')}, ${occluders.length} occluders, ${layout.props.length} models`);
console.log(`Lights: ${count(lights.lights, 'layer')} → ${outDir}`);
