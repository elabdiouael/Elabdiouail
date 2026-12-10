import * as THREE from 'three';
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

export function getDoorMaterials(leafWidth) {
  if (cache.metal) return cache;
  const { colors, glass, band } = DOORS_CONFIG;
  cache.metal = new THREE.MeshStandardMaterial({ color: colors.metal, metalness: 0.8, roughness: 0.38 });
  cache.bronze = new THREE.MeshStandardMaterial({ color: colors.bronze, metalness: 0.92, roughness: 0.28 });
  // Leaf glass: frosted mode is applied by setDoorGlassMode() per quality preset.
  cache.glass = new THREE.MeshPhysicalMaterial({
    color: colors.glass,
    transparent: true,
    opacity: glass.opacity,
    roughness: glass.roughness,
    metalness: glass.metalness,
    clearcoat: glass.clearcoat,
    clearcoatRoughness: glass.clearcoatRoughness,
    envMapIntensity: glass.envMapIntensity,
    depthWrite: false,
    // FrontSide: a glass box shows ONE layer (DoubleSide stacked 2 layers → milky white).
    side: THREE.FrontSide,
  });
  const normalMap = fluteNormalMap();
  normalMap.repeat.set(leafWidth / band.flutePitch, 1);
  cache.band = new THREE.MeshPhysicalMaterial({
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
 * Switches the leaf glass between real frosted transmission (Ultra / High) and a
 * translucent frosted sheet (Performance). Changing modes recompiles one program.
 */
export function setDoorGlassMode(glass, transmission) {
  const f = DOORS_CONFIG.frosted;
  glass.color.set(f.color);
  glass.roughness = f.roughness;
  glass.ior = f.ior;
  glass.thickness = f.thickness;
  glass.transmission = transmission ? 1 : 0;
  glass.transparent = !transmission;
  glass.opacity = transmission ? 1 : f.fallbackOpacity;
  glass.depthWrite = transmission;
  glass.needsUpdate = true;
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
