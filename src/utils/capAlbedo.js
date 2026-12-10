import * as THREE from 'three';

const cap = new THREE.Color();

/**
 * Clamps the base color of every lit (Standard / Physical) material to a
 * physical matte-white ceiling, per channel, so no surface reflects more light
 * than real museum plaster. Texture albedo is scaled through `color`.
 * Emissive light (screens, LEDs, signs), glass and unlit materials are untouched.
 * Idempotent: each material is processed once.
 */
export function capAlbedo(root, capHex) {
  cap.set(capHex);
  root.traverse((o) => {
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    mats.forEach((m) => {
      // Glass keeps its tint: it transmits light rather than diffusely reflecting it.
      if (!m?.isMeshStandardMaterial || m.transparent || m.transmission > 0 || m.userData.albedoCapped) return;
      m.color.setRGB(Math.min(m.color.r, cap.r), Math.min(m.color.g, cap.g), Math.min(m.color.b, cap.b));
      m.userData.albedoCapped = true;
    });
  });
}
