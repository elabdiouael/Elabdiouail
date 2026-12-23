import * as THREE from 'three';
import { bootPreset } from '@/lib/bootPreset';

/** The prefiltered HDRI ({ texture }), shared with the room probes' fallback. */
export const environmentMap = { texture: null };

/** Prefilters an equirectangular panorama at the probes' resolution. Returns the render target. */
export function equirectToPmrem(gl, equirect) {
  const cube = new THREE.WebGLCubeRenderTarget(bootPreset().probeResolution, { type: THREE.HalfFloatType });
  cube.fromEquirectangularTexture(gl, equirect);
  const pmrem = new THREE.PMREMGenerator(gl);
  const target = pmrem.fromCubemap(cube.texture);
  cube.dispose();
  pmrem.dispose();
  return target;
}
