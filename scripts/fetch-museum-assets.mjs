#!/usr/bin/env node
/**
 * fetch-museum-assets.mjs
 * Queries the live Poly Haven API (CC0), downloads verified HDRI / PBR texture
 * sets / glTF models into /public/assets, validates md5 integrity, optimizes
 * models with gltf-transform (Draco + WebP <= 1024px) and writes
 * public/assets/asset-manifest.json.
 *
 * Usage: npm run fetch-assets  (node scripts/fetch-museum-assets.mjs) [--force] [--skip-optimize]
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
const HDRI = { slot: 'sky', res: '1k', candidates: ['kloofendal_43d_clear', 'homecoming_center_rooftop', 'hochsal_field'] };

const TEXTURES = [
  // Honed warm stone for the museum floor (travertine-like veining, matte sheen).
  { slot: 'floorStone', res: '2k', candidates: ['marble_01', 'terrazzo_tiles', 'long_white_tiles'] },
  // Board-formed architectural concrete with form-tie holes for feature walls.
  { slot: 'concrete', res: '2k', candidates: ['concrete_wall_008', 'concrete_wall_006', 'smooth_concrete_floor'] },
  // Matte gallery lime plaster (only its micro-relief + roughness; tinted white).
  { slot: 'plaster', res: '1k', candidates: ['white_plaster_02', 'white_rough_plaster', 'grey_plaster'] },
  // Natural oak for acoustic slats, reception top and ceiling soffits.
  { slot: 'oak', res: '1k', candidates: ['oak_veneer_01', 'oak_veneer_02', 'white_oak_veneer'] },
  // Dark leather for gallery benches.
  { slot: 'leather', res: '1k', candidates: ['brown_leather', 'fabric_leather_02', 'leather_white'] },
  // Oak herringbone parquet for the career gallery.
  { slot: 'parquet', res: '2k', candidates: ['herringbone_parquet', 'rectangular_parquet'] },
  // Cinema: seat / curtain velvet and the woven wool of the carpet and acoustic panels.
  { slot: 'velvet', res: '1k', candidates: ['velour_velvet', 'terry_cloth'] },
  { slot: 'wool', res: '1k', candidates: ['wool_boucle', 'poly_wool_herringbone'] },
];
const TEXTURE_MAPS = { Diffuse: 'diff', nor_gl: 'nor_gl', arm: 'arm' };

const MODELS = [
  { slot: 'loungeChair', candidates: ['mid_century_lounge_chair', 'modern_arm_chair_01'] },
  { slot: 'armChair', candidates: ['modern_arm_chair_01', 'ArmChair_01'] },
  { slot: 'coffeeTable', candidates: ['modern_coffee_table_01', 'modern_coffee_table_02'] },
  // `simplify` = target triangle ratio (heavy scans are decimated for the FPS budget).
  { slot: 'plantTall', candidates: ['potted_plant_02', 'potted_plant_01'], simplify: 0.14, simplifyError: 0.01 },
  { slot: 'plantBushy', candidates: ['pachira_aquatica_01', 'potted_plant_01'], simplify: 0.18 },
  { slot: 'plantCalathea', candidates: ['calathea_orbifolia_01', 'anthurium_botany_01'], simplify: 0.6 },
  { slot: 'bust', candidates: ['marble_bust_01', 'concrete_cat_statue'], simplify: 0.4 },
  { slot: 'vaseA', candidates: ['ceramic_vase_03', 'ceramic_vase_01'], simplify: 0.3, simplifyError: 0.01 },
  { slot: 'vaseB', candidates: ['ceramic_vase_04', 'ceramic_vase_02'], simplify: 0.2, simplifyError: 0.01 },
  { slot: 'books', candidates: ['decorative_book_set_01', 'book_encyclopedia_set_01'], simplify: 0.3 },
  { slot: 'deskLamp', candidates: ['desk_lamp_arm_01', 'modern_ceiling_lamp_01'], simplify: 0.4 },
  // Screening lounge + richer furnishing (cinema sofas, side tables, sideboards, decor, art)
  { slot: 'sofa', candidates: ['sofa_02'] },
  { slot: 'sideTable', candidates: ['side_table_01'] },
  { slot: 'roundTable', candidates: ['coffee_table_round_01', 'modern_coffee_table_02'] },
  { slot: 'sideboard', candidates: ['modern_wooden_cabinet', 'drawer_cabinet'], simplify: 0.15, simplifyError: 0.03 },
  { slot: 'succulent', candidates: ['potted_plant_04', 'potted_plant_01'], simplify: 0.25, simplifyError: 0.01 },
  { slot: 'ceramicPot', candidates: ['ceramic_pot', 'planter_pot_clay'], simplify: 0.35, simplifyError: 0.01 },
  { slot: 'brassVase', candidates: ['brass_vase_01', 'brass_vase_02'], simplify: 0.12, simplifyError: 0.01 },
  // Cinema screening lounge + courtyard (added for the boutique redesign).
  { slot: 'ottoman', candidates: ['Ottoman_01', 'chinese_stool'] },
  { slot: 'teaSet', candidates: ['tea_set_01', 'wooden_bowl_02'], simplify: 0.18, simplifyError: 0.01 },
  { slot: 'woodenBowl', candidates: ['wooden_bowl_02', 'wooden_bowl_01'], simplify: 0.5, simplifyError: 0.01 },
  { slot: 'rockMoss', candidates: ['rock_moss_set_01', 'rock_moss_set_02'], simplify: 0.12, simplifyError: 0.01 },
  { slot: 'boulder', candidates: ['rock_07', 'rock_09'], simplify: 0.25, simplifyError: 0.01 },
  // Museum pieces: cinema-history objects in the foyer and a sculpture for the career gallery.
  { slot: 'filmProjector', candidates: ['filmstrip_projector_8mm', 'Camera_01'], simplify: 0.4, simplifyError: 0.006 },
  { slot: 'filmCamera', candidates: ['vintage_video_camera', 'Camera_01'], simplify: 0.4, simplifyError: 0.006 },
  { slot: 'horse', candidates: ['horse_statue_01', 'horse_head'], simplify: 0.4, simplifyError: 0.006 },
];

const md5 = (buf) => createHash('md5').update(buf).digest('hex');

async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'museum-asset-fetcher' } });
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

function optimizeModel(srcGltf, destGlb, simplify, simplifyError = 0.004) {
  if (SKIP_OPTIMIZE) return;
  const simplifyArgs = simplify
    ? ['--simplify', 'true', '--simplify-ratio', String(simplify), '--simplify-error', String(simplifyError)]
    : ['--simplify', 'false'];
  execFileSync(
    'npx',
    ['-y', '@gltf-transform/cli@4', 'optimize', srcGltf, destGlb,
      '--compress', 'draco', '--texture-compress', 'webp', '--texture-size', '1024',
      // Keep variant nodes separate so a single plant/shrub can be picked at runtime.
      '--join', 'false', '--flatten', 'false', ...simplifyArgs],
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
      optimizeModel(srcGltf, dest, model.simplify, model.simplifyError);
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

/** Fails fast with a clear message when the sandbox / network cannot reach Poly Haven. */
async function checkConnectivity() {
  try {
    const res = await fetch(`${API}/types`, { headers: { 'User-Agent': 'museum-asset-fetcher' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (err) {
    throw new Error(
      `Cannot reach ${API} (${err.message}). The museum still runs with the assets already in ` +
        'public/assets; re-run `npm run fetch-assets` on a machine with internet access.'
    );
  }
}

async function main() {
  await checkConnectivity();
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
