import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { renderScale } from '@/lib/renderScale';
import { BloomPass } from './passes/BloomPass';
import { ContactShadePass } from './passes/ContactShadePass';
import { DevelopPass } from './passes/DevelopPass';
import { EnlargePass } from './passes/EnlargePass';
import { colorTarget } from './passes/FullscreenPass';

/** The HDR picture of the museum, with 4 samples per pixel on every edge and, for contact shading, its depth. */
function sceneTarget(gl, withDepth) {
  const context = gl.getContext();
  const samples = Math.max(0, ...(context.getInternalformatParameter(context.RENDERBUFFER, context.RGBA16F, context.SAMPLES) || []));
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: Math.min(SCENE_CONFIG.postprocessing.samples, samples) });
  if (withDepth) target.depthTexture = new THREE.DepthTexture(1, 1);
  target.resolveDepthBuffer = withDepth;
  return target;
}

/**
 * Everything between the 3D scene and the canvas:
 * scene (HDR, renderScale) → contact shade → bloom → develop → enlarge.
 * Written for this museum instead of a general effect library: fewer full-screen passes
 * for the same picture. `contact` = samples of the contact shade (0 = none).
 * `render(scene, camera)` draws one frame, `dispose()` frees it.
 */
export function createFilmPipeline(gl, { contact: contactSamples, bloom: hasBloom, grain }) {
  const { grain: grainLevel } = SCENE_CONFIG.postprocessing;
  const drawn = sceneTarget(gl, contactSamples > 0);
  const developed = colorTarget(false);
  const contact = contactSamples ? new ContactShadePass(contactSamples) : null;
  const bloom = hasBloom ? new BloomPass() : null;
  const develop = new DevelopPass({ bloom, contact });
  const enlarge = new EnlargePass();
  const canvas = new THREE.Vector2();
  let frame = 0;

  const fit = () => {
    gl.getDrawingBufferSize(canvas);
    const width = Math.max(1, Math.round(canvas.x * renderScale.value));
    const height = Math.max(1, Math.round(canvas.y * renderScale.value));
    if (drawn.width === width && drawn.height === height) return;
    [drawn, developed, contact, bloom].forEach((x) => x?.setSize(width, height));
  };

  return {
    render(scene, camera) {
      fit();
      gl.setRenderTarget(drawn);
      gl.render(scene, camera);
      contact?.render(gl, drawn.depthTexture, camera);
      bloom?.render(gl, drawn);

      const smaller = drawn.width < canvas.x;
      frame = (frame + 1) % 64;
      [develop, enlarge].forEach(({ uniforms }) => { uniforms.grainSeed.value = frame; });
      develop.uniforms.source.value = drawn.texture;
      develop.uniforms.depthMap.value = drawn.depthTexture;
      develop.uniforms.toneMappingExposure.value = gl.toneMappingExposure;
      develop.uniforms.grain.value = grain && !smaller ? grainLevel : 0;
      develop.draw(gl, smaller ? developed : null);
      if (smaller) {
        enlarge.uniforms.source.value = developed.texture;
        enlarge.uniforms.grain.value = grain ? grainLevel : 0;
        enlarge.draw(gl, null);
      }
    },
    dispose() {
      drawn.depthTexture?.dispose();
      [drawn, developed, contact, bloom, develop, enlarge].forEach((x) => x?.dispose());
    },
  };
}
