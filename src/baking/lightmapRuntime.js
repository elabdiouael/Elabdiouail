import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GI_CONFIG } from '@/config/gi.config';
import { isBakeable } from '@/baking/bakeRegistry';
import { regenerateUv0 } from '@/baking/regenerateUv0';

/**
 * Dual-mode GI runtime. Loads bake-manifest.json; when it reports `baked`, loads
 * the baked shell GLB (geometry with lightmap UVs) + one lightmap per bake group,
 * then mounts the baked geometry on the matching named meshes (keeping their PBR
 * materials) and binds `material.lightMap` on channel 1. Everything is reversible
 * so the Esc-menu toggle can flip back to the procedural Architectural GI.
 */
const BASE = GI_CONFIG.baked.manifestUrl.replace(/[^/]+$/, '');

export async function fetchBakeManifest() {
  try {
    const res = await fetch(GI_CONFIG.baked.manifestUrl, { cache: 'no-cache' });
    if (!res.ok) return null;
    const manifest = await res.json();
    if (manifest?.status !== 'baked') return null;
    if (manifest.shellVersion !== GI_CONFIG.baked.shellVersion) {
      console.info(
        `[gi] Baked lightmaps are for shell v${manifest.shellVersion ?? 1}, the museum is v${GI_CONFIG.baked.shellVersion}: using real-time GI. Run \`npm run bake:lightmaps\` to re-bake.`,
      );
      return null;
    }
    return manifest;
  } catch {
    return null;
  }
}

function loadTexture(loader, url, maxAnisotropy) {
  return loader.loadAsync(url).then((tex) => {
    tex.flipY = false;
    tex.channel = 1;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    return tex;
  });
}

/** Load the baked GLB + lightmaps: { geometries: Map(name → BufferGeometry), textures: {group → Texture} }. */
export async function loadBakedAssets(manifest, maxAnisotropy = 8) {
  const gltf = await new GLTFLoader().loadAsync(BASE + manifest.shell);
  const geometries = new Map();
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    o.updateWorldMatrix(true, false);
    const geo = o.geometry.clone().applyMatrix4(o.matrixWorld);
    if (manifest.lightmapUv === 0 || !geo.attributes.uv1) {
      geo.setAttribute('uv1', geo.attributes.uv);
      geo.deleteAttribute('uv');
    }
    geometries.set(o.name, geo);
  });
  gltf.scene.traverse((o) => o.isMesh && o.geometry.dispose());
  const loader = new THREE.TextureLoader();
  const entries = await Promise.all(
    Object.entries(manifest.groups).map(async ([group, g]) => [group, { tex: await loadTexture(loader, BASE + g.file, maxAnisotropy), scale: g.encodeScale }])
  );
  return { geometries, textures: Object.fromEntries(entries) };
}

/** Mount baked geometry + lightmaps on the live shell meshes. Returns an undo function. */
export function applyBakedLighting(scene, manifest, assets) {
  const undo = [];
  const { lightMapIntensity } = GI_CONFIG.baked;
  scene.traverse((mesh) => {
    if (!isBakeable(mesh)) return;
    const baked = assets.geometries.get(mesh.name);
    const info = manifest.meshes?.[mesh.name];
    const lm = info && assets.textures[info.group];
    if (!baked || !lm) return;
    mesh.updateWorldMatrix(true, false);
    // Baked vertices are world space: bring them into the mesh's local space.
    const geo = baked.clone().applyMatrix4(mesh.matrixWorld.clone().invert());
    if (!geo.attributes.uv) regenerateUv0(geo, info.uvMode, baked);
    const original = mesh.geometry;
    const mat = mesh.material;
    mesh.geometry = geo;
    // Lightmap irradiance is divided by PI in the Lambert BRDF and was range-encoded.
    mat.lightMap = lm.tex;
    mat.lightMapIntensity = lightMapIntensity * Math.PI * lm.scale;
    mat.needsUpdate = true;
    undo.push(() => {
      mesh.geometry = original;
      geo.dispose();
      mat.lightMap = null;
      mat.needsUpdate = true;
    });
  });
  return () => undo.forEach((fn) => fn());
}

export function disposeBakedAssets(assets) {
  assets.geometries.forEach((g) => g.dispose());
  Object.values(assets.textures).forEach(({ tex }) => tex.dispose());
}
