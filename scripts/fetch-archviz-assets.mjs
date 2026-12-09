#!/usr/bin/env node
/**
 * fetch-archviz-assets.mjs
 * Queries the live Poly Haven API (CC0), downloads verified HDRI / PBR texture
 * sets / glTF models into /public/assets, validates md5 integrity, optimizes
 * models with gltf-transform (Draco + WebP <= 1024px) and writes
 * public/assets/asset-manifest.json.
 *
 * Usage: node scripts/fetch-archviz-assets.mjs [--force] [--skip-optimize]
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'assets');
const TMP = join(ROOT, '.asset-cache');
const API = 'https://api.polyhaven.com';
const FORCE = process.argv.includes('--force');
const SKIP_OPTIMIZE = process.argv.includes('--skip-optimize');

/** Each slot lists candidates in order of preference; the first one live in the API wins. */
const HDRI = { slot: 'sky', res: '2k', candidates: ['bellapais_abbey_ruins', 'bloem_olive_house', 'chinese_garden'] };

const TEXTURES = [
  { slot: 'floorOak', res: '2k', candidates: ['wood_floor', 'laminate_floor_02', 'wooden_floor_01'] },
  { slot: 'tadelakt', res: '1k', candidates: ['plastered_wall', 'plastered_wall_04', 'beige_wall_001'] },
  { slot: 'limestone', res: '1k', candidates: ['marble_01', 'long_white_tiles', 'stone_tiles'] },
  { slot: 'cedar', res: '1k', candidates: ['european_walnut_veneer_04', 'black_walnut_veneer_01', 'wood_table_001'] },
  { slot: 'linen', res: '1k', candidates: ['rough_linen', 'fabric_pattern_07', 'cotton_jersey'] },
  { slot: 'exteriorPlaster', res: '1k', candidates: ['patterned_clay_plaster', 'clay_plaster', 'red_plaster_weathered'] },
  { slot: 'patioTiles', res: '1k', candidates: ['terracotta_floor_tiles', 'patio_tiles', 'square_tiles_02'] },
  { slot: 'grass', res: '1k', candidates: ['leafy_grass', 'sparse_grass', 'grass_ground'] },
];
const TEXTURE_MAPS = { Diffuse: 'diff', nor_gl: 'nor_gl', arm: 'arm' };

const MODELS = [
  { slot: 'plantTall', candidates: ['potted_plant_02', 'potted_plant_01'] },
  { slot: 'plantBushy', candidates: ['pachira_aquatica_01', 'potted_plant_01'] },
  { slot: 'plantSmall', candidates: ['potted_plant_04', 'anthurium_botany_01'] },
  { slot: 'vaseAntique', candidates: ['antique_ceramic_vase_01', 'ceramic_vase_01'] },
  { slot: 'vaseCeramic', candidates: ['ceramic_vase_02', 'ceramic_vase_03'] },
  { slot: 'books', candidates: ['decorative_book_set_01', 'book_encyclopedia_set_01'] },
  { slot: 'teaSet', candidates: ['tea_set_01', 'brass_goblets'] },
  { slot: 'brassVase', candidates: ['brass_vase_01', 'brass_vase_02'] },
  { slot: 'pillows', candidates: ['throw_pillows_01'] },
  { slot: 'lantern', candidates: ['Lantern_01', 'brass_diya_lantern'] },
  { slot: 'shrub', candidates: ['shrub_02', 'shrub_04'] },
  { slot: 'jug', candidates: ['jug_01', 'metal_jug'] },
];

const md5 = (buf) => createHash('md5').update(buf).digest('hex');

async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'archviz-asset-fetcher' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function download(url, dest, expectedMd5) {
  if (!FORCE && existsSync(dest) && (!expectedMd5 || md5(readFileSync(dest)) === expectedMd5)) {
    return 'cached';
  }
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (expectedMd5 && md5(buf) !== expectedMd5) throw new Error('md5 mismatch');
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, buf);
      return 'downloaded';
    } catch (err) {
      if (attempt === 3) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, attempt * 1500));
    }
  }
  return 'failed';
}

function pick(listing, candidates, filesOk = () => true) {
  return candidates.find((id) => listing[id] && filesOk(id));
}

async function fetchHdri(manifest) {
  const listing = await getJson(`${API}/assets?t=hdris`);
  const id = pick(listing, HDRI.candidates);
  if (!id) throw new Error('No HDRI candidate available');
  const files = await getJson(`${API}/files/${id}`);
  const file = files.hdri[HDRI.res].hdr;
  const rel = `hdri/${id}_${HDRI.res}.hdr`;
  console.log(`[hdri] ${id} ${await download(file.url, join(OUT, rel), file.md5)}`);
  manifest.hdri[HDRI.slot] = { id, path: `/assets/${rel}`, license: 'CC0', source: `https://polyhaven.com/a/${id}` };
}

async function fetchTextures(manifest) {
  const listing = await getJson(`${API}/assets?t=textures`);
  for (const tex of TEXTURES) {
    const id = pick(listing, tex.candidates);
    if (!id) throw new Error(`No texture for ${tex.slot}`);
    const files = await getJson(`${API}/files/${id}`);
    const entry = { id, license: 'CC0', source: `https://polyhaven.com/a/${id}`, maps: {} };
    for (const [apiKey, short] of Object.entries(TEXTURE_MAPS)) {
      const file = files[apiKey]?.[tex.res]?.jpg;
      if (!file) continue;
      const rel = `textures/${id}/${id}_${short}_${tex.res}.jpg`;
      const status = await download(file.url, join(OUT, rel), file.md5);
      entry.maps[short] = `/assets/${rel}`;
      console.log(`[texture] ${tex.slot} ${id} ${short} ${status}`);
    }
    manifest.textures[tex.slot] = entry;
  }
}

function optimizeModel(srcGltf, destGlb) {
  if (SKIP_OPTIMIZE) return;
  execFileSync(
    'npx',
    ['-y', '@gltf-transform/cli@4', 'optimize', srcGltf, destGlb,
      '--compress', 'draco', '--texture-compress', 'webp', '--texture-size', '1024',
      // Keep variant nodes separate so a single plant/shrub can be picked at runtime.
      '--join', 'false', '--flatten', 'false'],
    { stdio: 'inherit' }
  );
}

async function fetchModels(manifest) {
  const listing = await getJson(`${API}/assets?t=models`);
  for (const model of MODELS) {
    let chosen = null;
    let gltf = null;
    for (const id of model.candidates) {
      if (!listing[id]) continue;
      const files = await getJson(`${API}/files/${id}`);
      gltf = files.gltf?.['1k']?.gltf;
      if (gltf) { chosen = id; break; }
    }
    if (!chosen) {
      console.warn(`[model] ${model.slot}: no glTF candidate available, skipping`);
      continue;
    }
    const rel = `models/${chosen}.glb`;
    const dest = join(OUT, rel);
    if (FORCE || !existsSync(dest)) {
      const workDir = join(TMP, chosen);
      const srcGltf = join(workDir, `${chosen}.gltf`);
      await download(gltf.url, srcGltf, gltf.md5);
      for (const [relPath, inc] of Object.entries(gltf.include)) {
        await download(inc.url, join(workDir, relPath), inc.md5);
      }
      mkdirSync(dirname(dest), { recursive: true });
      optimizeModel(srcGltf, dest);
    }
    const sizeKb = existsSync(dest) ? Math.round(statSync(dest).size / 1024) : 0;
    console.log(`[model] ${model.slot} ${chosen} -> ${rel} (${sizeKb} KB)`);
    manifest.models[model.slot] = {
      id: chosen,
      path: `/assets/${rel}`,
      sizeKb,
      license: 'CC0',
      source: `https://polyhaven.com/a/${chosen}`,
    };
  }
}

function validate(manifest) {
  const paths = [
    ...Object.values(manifest.hdri).map((h) => h.path),
    ...Object.values(manifest.textures).flatMap((t) => Object.values(t.maps)),
    ...Object.values(manifest.models).map((m) => m.path),
  ];
  const missing = paths.filter((p) => !existsSync(join(ROOT, 'public', p)) || statSync(join(ROOT, 'public', p)).size === 0);
  if (missing.length) throw new Error(`Missing/empty assets:\n${missing.join('\n')}`);
  console.log(`[validate] ${paths.length} files OK`);
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const manifest = { generatedAt: new Date().toISOString(), provider: 'Poly Haven (CC0)', hdri: {}, textures: {}, models: {} };
  await fetchHdri(manifest);
  await fetchTextures(manifest);
  await fetchModels(manifest);
  validate(manifest);
  writeFileSync(join(OUT, 'asset-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  if (existsSync(TMP)) rmSync(TMP, { recursive: true, force: true });
  console.log('[done] public/assets/asset-manifest.json written');
}

main().catch((err) => {
  console.error(`[error] ${err.message}`);
  process.exit(1);
});
