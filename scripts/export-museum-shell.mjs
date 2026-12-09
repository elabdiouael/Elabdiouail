#!/usr/bin/env node
/**
 * Exports ONLY the static bakeable architectural shell + the light rig for the
 * Blender Cycles lightmap bake:
 *   /tmp/museum-shell-raw.glb   named meshes (walls, ceilings, floor, monoliths), world space
 *   /tmp/bake-lights.json       sun, sky, window portals, track spots, 2700K practicals, toe-kick LEDs
 * Reuses the app's own geometry builders and config (no browser needed).
 * Usage: node scripts/export-museum-shell.mjs [--out-dir=/tmp]
 */
import './lib/register-alias.mjs';
import { mkdirSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// GLTFExporter's binary path reads Blobs through FileReader, which Node lacks.
if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buf) => { this.result = buf; this.onloadend?.(); this.onload?.(); });
    }
    readAsDataURL(blob) {
      blob.arrayBuffer().then((buf) => {
        this.result = `data:${blob.type};base64,${Buffer.from(buf).toString('base64')}`;
        this.onloadend?.(); this.onload?.();
      });
    }
  };
}

const arg = process.argv.find((a) => a.startsWith('--out-dir='));
const outDir = arg ? arg.split('=')[1] : (process.platform === 'win32' ? os.tmpdir() : '/tmp');

const { buildBakeShell, buildBakeScene } = await import('@/baking/buildBakeShell');
const { buildBakeLights } = await import('@/baking/bakeLights');
const { exportShellGLB } = await import('@/baking/exportShellGLB');

const entries = buildBakeShell();
const glb = await exportShellGLB(buildBakeScene(entries));
const lights = buildBakeLights();

mkdirSync(outDir, { recursive: true });
const glbPath = path.join(outDir, 'museum-shell-raw.glb');
const lightsPath = path.join(outDir, 'bake-lights.json');
writeFileSync(glbPath, Buffer.from(glb));
writeFileSync(lightsPath, JSON.stringify(lights, null, 2));

const tris = entries.reduce((n, e) => n + (e.geometry.index ? e.geometry.index.count / 3 : 0), 0);
console.log(`Shell: ${entries.length} meshes, ${tris} triangles → ${glbPath} (${(glb.byteLength / 1024).toFixed(1)} KB)`);
const byType = lights.lights.reduce((m, l) => ({ ...m, [l.type]: (m[l.type] || 0) + 1 }), {});
console.log(`Lights: ${JSON.stringify(byType)} → ${lightsPath}`);
entries.forEach((e) => console.log(`  ${e.group.padEnd(22)} ${e.name}`));
