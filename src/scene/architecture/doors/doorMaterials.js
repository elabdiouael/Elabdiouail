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
  const { colors, glass } = DOORS_CONFIG;
  cache.metal = new THREE.MeshStandardMaterial({ color: colors.metal, metalness: 0.8, roughness: 0.38 });
  cache.bronze = new THREE.MeshStandardMaterial({ color: colors.bronze, metalness: 0.92, roughness: 0.28 });
  const normalMap = fluteNormalMap();
  normalMap.repeat.set(leafWidth / glass.flutePitch, 1);
  cache.glass = new THREE.MeshPhysicalMaterial({
    color: colors.glass,
    transparent: true,
    opacity: glass.opacity,
    roughness: glass.roughness,
    metalness: 0,
    clearcoat: glass.clearcoat,
    clearcoatRoughness: glass.clearcoatRoughness,
    envMapIntensity: glass.envMapIntensity,
    normalMap,
    normalScale: new THREE.Vector2(glass.normalScale, glass.normalScale),
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  cache.led = new THREE.MeshBasicMaterial({ toneMapped: false });
  return cache;
}

export function disposeDoorMaterials() {
  Object.values(cache).forEach((m) => {
    m.normalMap?.dispose();
    m.dispose();
  });
  Object.keys(cache).forEach((k) => delete cache[k]);
}
