import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { FullscreenPass } from './passes/FullscreenPass';

const COPY = /* glsl */ `
uniform sampler2D source;
void main() { outColor = texelFetch(source, ivec2(gl_FragCoord.xy), 0); }`;

/**
 * Smooth edges for a canvas that was created without antialiasing: a scene started on a
 * higher preset that has stepped down to Lite. Draws beside the canvas, then copies it over.
 */
export function createSmoothCanvas(gl) {
  const target = new THREE.WebGLRenderTarget(1, 1, {
    samples: Math.min(SCENE_CONFIG.postprocessing.samples, gl.capabilities.maxSamples),
    internalFormat: 'RGBA8',
    colorSpace: gl.outputColorSpace,
  });
  // The flag three gives a headset's screen: tone mapping and color as on the canvas.
  target.isXRRenderTarget = true;
  const copy = new FullscreenPass('copy', COPY, { source: { value: target.texture } });
  const canvas = new THREE.Vector2();

  return {
    render(scene, camera) {
      gl.getDrawingBufferSize(canvas);
      target.setSize(canvas.x, canvas.y);
      gl.setRenderTarget(target);
      gl.render(scene, camera);
      copy.draw(gl, null);
    },
    dispose() {
      target.dispose();
      copy.dispose();
    },
  };
}
