import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';

/** The prefiltered HDRI ({ texture }), shared with the room probes' fallback. */
export const environmentMap = { texture: null };

/** Prefilters an equirectangular HDRI at the probes' resolution. Returns the render target. */
export function prefilterEnvironment(gl, equirect) {
  const cube = new THREE.WebGLCubeRenderTarget(LIGHTING_CONFIG.probes.resolution, { type: THREE.HalfFloatType });
  cube.fromEquirectangularTexture(gl, equirect);
  const pmrem = new THREE.PMREMGenerator(gl);
  const target = pmrem.fromCubemap(cube.texture);
  cube.dispose();
  pmrem.dispose();
  return target;
}
