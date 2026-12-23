#!/usr/bin/env node
/**
 * Photographs every room of the running museum into public/assets/boot/probes/<room>.hdr:
 * the reflections of the Lite preset, so weak machines skip 30 renders at start-up.
 * Re-run after changing walls, lights or large furniture:
 *   npm run build && npm start        (in one terminal)
 *   npm run bake:probes               (in another; needs Playwright, `npm i -g playwright`)
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { encodeHdr } from './lib/hdr.mjs';

const URL_BASE = process.argv[2] || 'http://localhost:3000';
const WIDTH = 256;
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'assets', 'boot', 'probes');
const { chromium } = createRequire(import.meta.url)('playwright');

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 320, height: 180 } });
await page.addInitScript(() => localStorage.setItem('museum-quality-preset', 'high'));
await page.goto(`${URL_BASE}/?mode=3d&snap`);
await page.waitForSelector('canvas[data-scene-ready="true"]', { state: 'attached', timeout: 180000 });
const rooms = await page.evaluate((width) => window.__galleryProbes(width), WIDTH);
await browser.close();

mkdirSync(OUT, { recursive: true });
for (const [room, pixels] of Object.entries(rooms)) {
  const height = WIDTH / 2;
  // WebGL reads bottom-up, .hdr files run top-down.
  const hdr = encodeHdr(WIDTH, height, (x, y) => pixels.slice(((height - 1 - y) * WIDTH + x) * 4, ((height - 1 - y) * WIDTH + x) * 4 + 3));
  writeFileSync(path.join(OUT, `${room}.hdr`), hdr);
  console.log(`[probes] ${room}.hdr ${(hdr.length / 1024).toFixed(0)} KB`);
}
