#!/usr/bin/env node
/**
 * Writes public/assets/boot: small copies of every texture, model, lightmap and the
 * HDRI, at the same relative paths. The museum opens with them on every device; strong
 * machines then stream the full files (src/scene/assets/textureUpgrade.js).
 * Run after `fetch-assets` or `bake:lightmaps`: npm run assets:boot
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { recodeGlbImages } from './lib/glb-images.mjs';
import { shrinkHdr } from './lib/hdr.mjs';

const ASSETS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'assets');
const BOOT = path.join(ASSETS, 'boot');
const SIZE = { color: 1024, data: 512, modelColor: 512, modelData: 256, lightmap: 1024, hdriFactor: 2 };
const QUALITY = { color: 68, data: 72, lightmap: 84 };

const webp = (image, size, quality) =>
  image.resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true, kernel: 'lanczos3' }).webp({ quality, smartSubsample: true, effort: 6 }).toBuffer();
const files = (dir) => readdirSync(path.join(ASSETS, dir), { recursive: true }).map((f) => path.join(dir, f)).filter((f) => statSync(path.join(ASSETS, f)).isFile());

let before = 0;
let after = 0;
function write(rel, original, data) {
  const target = path.join(BOOT, rel);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, data);
  before += original.length;
  after += data.length;
}
const read = (rel) => readFileSync(path.join(ASSETS, rel));

// boot/probes is written by `npm run bake:probes`: leave it alone.
['textures', 'models', 'baked', 'hdri'].forEach((dir) => rmSync(path.join(BOOT, dir), { recursive: true, force: true }));
for (const rel of files('textures')) {
  const isColor = /_diff_/.test(rel);
  const original = read(rel);
  write(rel.replace(/\.jpg$/, '.webp'), original, await webp(sharp(original), isColor ? SIZE.color : SIZE.data, isColor ? QUALITY.color : QUALITY.data));
}
for (const rel of files('models')) {
  const original = read(rel);
  write(rel, original, await recodeGlbImages(original, (image, isColor) => webp(image, isColor ? SIZE.modelColor : SIZE.modelData, isColor ? QUALITY.color : QUALITY.data)));
}
for (const rel of files('baked/lightmaps')) {
  const original = read(rel);
  write(rel, original, await webp(sharp(original), SIZE.lightmap, QUALITY.lightmap));
}
for (const rel of files('hdri')) {
  const original = read(rel);
  write(rel, original, shrinkHdr(original, SIZE.hdriFactor));
}
console.log(`[boot] ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB in public/assets/boot`);
