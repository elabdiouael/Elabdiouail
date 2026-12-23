import * as THREE from 'three';
import { createSurface } from '@/scene/materials/createSurface';
import { DOORS_CONFIG } from '@/config/doors.config';

const cache = {};

/** Vertical fluted-glass rib normal map (one rib per texture repeat). */
function fluteNormalMap() {
  const w = 64;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = 4;
  const g = canvas.getContext('2d');
  for (let x = 0; x < w; x += 1) {
    const slope = Math.cos((x / w) * Math.PI); // convex rib: tilts +x → -x
    const r = Math.round(128 + slope * 110);
    g.fillStyle = `rgb(${r},128,255)`;
    g.fillRect(x, 0, 1, 4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

/** Fine sandblast (acid-etch) micro-noise as a tiling normal map. */
function frostNoiseNormalMap(size) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d');
  const img = g.createImageData(size, size);
  // Deterministic hash noise so every load looks identical.
  let seed = 1337;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < size * size; i += 1) {
    img.data[i * 4] = Math.round(128 + (rnd() - 0.5) * 120);
    img.data[i * 4 + 1] = Math.round(128 + (rnd() - 0.5) * 120);
    img.data[i * 4 + 2] = 255;
    img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

export function getDoorMaterials(leafWidth) {
  if (cache.metal) return cache;
  const { colors, glass, band } = DOORS_CONFIG;
  cache.metal = new THREE.MeshStandardMaterial({ color: colors.metal, metalness: 0.8, roughness: 0.38 });
  cache.bronze = new THREE.MeshStandardMaterial({ color: colors.bronze, metalness: 0.92, roughness: 0.28 });
  // Leaf glass: acid-etched frosted sheet, no transmission pass.
  const { frosted } = DOORS_CONFIG;
  const frostMap = frostNoiseNormalMap(frosted.noiseSize);
  frostMap.repeat.set(leafWidth * frosted.noiseRepeat, frosted.noiseRepeat * 2.2);
  cache.glass = createSurface({
    color: frosted.color,
    transparent: true,
    opacity: frosted.opacity,
    roughness: frosted.roughness,
    metalness: frosted.metalness,
    transmission: 0,
    clearcoat: glass.clearcoat,
    clearcoatRoughness: glass.clearcoatRoughness,
    envMapIntensity: frosted.envMapIntensity,
    normalMap: frostMap,
    normalScale: new THREE.Vector2(frosted.noiseScale, frosted.noiseScale),
    depthWrite: false,
    // FrontSide: a glass box shows ONE layer (DoubleSide stacked 2 layers → milky white).
    side: THREE.FrontSide,
  });
  const normalMap = fluteNormalMap();
  normalMap.repeat.set(leafWidth / band.flutePitch, 1);
  cache.band = createSurface({
    color: colors.band,
    transparent: true,
    opacity: band.opacity,
    roughness: band.roughness,
    clearcoat: glass.clearcoat,
    clearcoatRoughness: glass.clearcoatRoughness,
    envMapIntensity: glass.envMapIntensity * 0.8,
    normalMap,
    normalScale: new THREE.Vector2(band.normalScale, band.normalScale),
    depthWrite: false,
    side: THREE.FrontSide,
  });
  cache.led = new THREE.MeshBasicMaterial({ toneMapped: false });
  return cache;
}

/**
 * Frees the GPU programs and textures but keeps the material objects: React
 * Strict Mode (dev) unmounts and remounts with the same memoized cache, and
 * three.js re-uploads a disposed material the next time it renders.
 */
export function disposeDoorMaterials() {
  Object.values(cache).forEach((m) => {
    m.normalMap?.dispose();
    m.dispose();
  });
}
