import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { MUSEUM } from '@/config/museum.config';
import { forEachZoneObject } from '@/scene/visibility/zoneRegistry';

/**
 * Captures one PMREM reflection probe per room: a cube render at eye height in
 * the room center, rendered against the HDRI-lit scene with every room's
 * contents visible. Returns { zoneKey: { texture, dispose } }.
 */
export function captureZoneProbes(gl, scene) {
  const cfg = LIGHTING_CONFIG.probes;
  const pmrem = new THREE.PMREMGenerator(gl);
  const cubeTarget = new THREE.WebGLCubeRenderTarget(cfg.resolution, { type: THREE.HalfFloatType });
  const cubeCamera = new THREE.CubeCamera(cfg.near, cfg.far, cubeTarget);
  const hidden = [];
  forEachZoneObject((_, o) => {
    if (!o.visible) hidden.push(o);
    o.visible = true;
  });
  const probes = {};
  Object.entries(MUSEUM.zones).forEach(([key, z]) => {
    cubeCamera.position.set((z.x[0] + z.x[1]) / 2, cfg.height, (z.z[0] + z.z[1]) / 2);
    cubeCamera.update(gl, scene);
    const rt = pmrem.fromCubemap(cubeTarget.texture);
    probes[key] = { texture: rt.texture, dispose: () => rt.dispose() };
  });
  hidden.forEach((o) => (o.visible = false));
  cubeTarget.dispose();
  pmrem.dispose();
  return probes;
}
