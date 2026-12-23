import * as THREE from 'three';
import { GI_CONFIG } from '@/config/gi.config';
import { isBakeable, LAYER_B } from '@/baking/bakeRegistry';
import { withHostLightmapUv } from '@/baking/lightmapGuests';
import { trackUpgrade } from '@/scene/assets/textureUpgrade';
import { attachLightmap, LIGHT_LAYERS } from '@/scene/materials/bakedLightChunk';

/**
 * Loads the Cycles bake (manifest + packed lightmap UVs + two lightmaps per group)
 * and binds it to the live shell meshes. The museum keeps its own procedural
 * geometry: only a `uvLm` attribute is added, in the exact vertex order the baker
 * received. Everything is reversible, so the Esc-menu toggle can go back to the
 * real-time Architectural GI.
 */
const BASE = GI_CONFIG.baked.manifestUrl.replace(/[^/]+$/, '');
/** Small copies of the lightmaps; the full ones are streamed later (textureUpgrade.js). */
const BOOT = GI_CONFIG.baked.bootUrl;

export async function fetchBakeManifest() {
  try {
    const res = await fetch(GI_CONFIG.baked.manifestUrl, { cache: 'no-cache' });
    if (!res.ok) return null;
    const manifest = await res.json();
    if (manifest?.status !== 'baked') return null;
    if (manifest.shellVersion !== GI_CONFIG.baked.shellVersion) {
      console.info(`[gi] Baked lightmaps are for shell v${manifest.shellVersion ?? 1}, the museum is v${GI_CONFIG.baked.shellVersion}: using real-time GI. Run \`npm run bake:lightmaps\` to re-bake.`);
      return null;
    }
    return manifest;
  } catch {
    return null;
  }
}

async function loadTexture(loader, file, maxAnisotropy) {
  const tex = await loader.loadAsync(`${BOOT}${file}`);
  tex.userData.untrack = trackUpgrade(`${BASE}${file}`, tex);
  tex.flipY = false;
  tex.colorSpace = THREE.NoColorSpace; // log-encoded, decoded in bakedLightChunk
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** { uvs: Uint16Array, groups: { name: [{ tex, scale } × 2] } } */
export async function loadBakedAssets(manifest, maxAnisotropy = 4) {
  const loader = new THREE.TextureLoader();
  const layers = Object.entries(manifest.groups).map(async ([group, g]) => [
    group,
    await Promise.all(g.layers.map(async (l) => ({ tex: await loadTexture(loader, `${l.file}?v=${encodeURIComponent(manifest.generatedAt)}`, maxAnisotropy), scale: l.encodeScale }))),
  ]);
  const uvs = fetch(`${BASE}${manifest.uvs}?v=${encodeURIComponent(manifest.generatedAt)}`).then((r) => {
    if (!r.ok) throw new Error(`lightmap UVs: HTTP ${r.status}`);
    return r.arrayBuffer();
  });
  const [buffer, ...entries] = await Promise.all([uvs, ...layers]);
  return { uvs: new Uint16Array(buffer), groups: Object.fromEntries(entries) };
}

/** Shell meshes a bake can light, or [] when any of them changed since it was made. */
export function matchShell(scene, manifest) {
  const meshes = [];
  scene.traverse((o) => isBakeable(o) && meshes.push(o));
  const stale = meshes.find((m) => manifest.meshes[m.name]?.count !== m.geometry.attributes.position.count);
  if (!stale) return meshes;
  console.warn(`[gi] "${stale.name}" changed since the last bake: using real-time GI. Run \`npm run bake:lightmaps\`.`);
  return [];
}

/**
 * Lights the shell with its lightmaps. `probeFor(mesh)` returns the room reflection
 * probe of a polished floor (or null). `guests` = [{ mesh, host }] objects lying on a
 * baked floor, which borrow its light. Returns an undo function.
 */
export function applyBakedLighting(meshes, manifest, assets, probeFor = () => null, guests = []) {
  const { gain, relief, chroma } = GI_CONFIG.baked;
  const light = (mesh, name, uv) => {
    const { group } = manifest.meshes[name];
    const [a, b] = assets.groups[group];
    const cinema = LAYER_B[group] === 'film';
    mesh.geometry.setAttribute('uvLm', uv);
    // Cycles stores E / π; three.js expects irradiance E.
    const detach = attachLightmap(mesh.material, {
      a: a.tex,
      b: b.tex,
      scale: [a.scale * Math.PI * (cinema ? gain.house : gain.fixtures), b.scale * Math.PI * (cinema ? gain.film : gain.daylight)],
      tintA: cinema ? LIGHT_LAYERS.house : LIGHT_LAYERS.fixtures,
      tintB: cinema ? LIGHT_LAYERS.film : LIGHT_LAYERS.daylight,
      relief,
      logRange: manifest.logRange,
      chroma: cinema ? chroma.cinema : chroma.museum,
      probe: probeFor(mesh),
    });
    return () => {
      detach();
      mesh.geometry.deleteAttribute('uvLm');
    };
  };
  const undo = meshes.map((mesh) => {
    const { offset, count } = manifest.meshes[mesh.name];
    return light(mesh, mesh.name, new THREE.BufferAttribute(assets.uvs.subarray(offset * 2, (offset + count) * 2), 2, true));
  });
  guests.forEach(({ mesh, host }) => undo.push(light(mesh, host.name, withHostLightmapUv(mesh, host))));
  return () => undo.forEach((fn) => fn());
}

export function disposeBakedAssets(assets) {
  Object.values(assets.groups).flat().forEach(({ tex }) => {
    tex.userData.untrack();
    tex.dispose();
  });
}
