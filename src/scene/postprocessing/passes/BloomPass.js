import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { FINITE_LIGHT } from './finiteLight';
import { colorTarget, FullscreenPass } from './FullscreenPass';

/** 13 taps, two texels apart (Jimenez 2014): halves an image without shimmering. */
const SHRINK = /* glsl */ `
uniform sampler2D source;
uniform vec2 texel;
uniform vec2 threshold; // start, width; only the first step has one
${FINITE_LIGHT}
vec3 tap(float x, float y) {
  vec3 c = texture(source, vUv + texel * vec2(x, y)).rgb;
#ifdef BRIGHT_ONLY
  c = finiteLight(c);
  c *= smoothstep(threshold.x, threshold.x + threshold.y, dot(c, vec3(0.2126, 0.7152, 0.0722)));
#endif
  return c;
}
void main() {
  vec3 inner = tap(-1.0, 1.0) + tap(1.0, 1.0) + tap(-1.0, -1.0) + tap(1.0, -1.0);
  vec3 outer = tap(-2.0, 2.0) + tap(0.0, 2.0) + tap(2.0, 2.0) + tap(-2.0, 0.0) + tap(0.0, 0.0)
    + tap(2.0, 0.0) + tap(-2.0, -2.0) + tap(0.0, -2.0) + tap(2.0, -2.0);
  outColor = vec4(inner * 0.125 + outer * 0.05556, 1.0);
}`;

/** Tent filter: enlarges the smaller level over the larger one. */
const GROW = /* glsl */ `
uniform sampler2D source;
uniform vec2 texel;
vec3 tap(float x, float y) { return texture(source, vUv + texel * vec2(x, y)).rgb; }
void main() {
  vec3 c = tap(0.0, 0.0) * 0.25
    + (tap(0.0, 1.0) + tap(0.0, -1.0) + tap(1.0, 0.0) + tap(-1.0, 0.0)) * 0.125
    + (tap(-1.0, 1.0) + tap(1.0, 1.0) + tap(-1.0, -1.0) + tap(1.0, -1.0)) * 0.0625;
  outColor = vec4(c, 1.0);
}`;

/** Soft halo around lamps, screens and the sky: shrink the bright parts, then blend them back up. */
export class BloomPass {
  constructor() {
    const { bloomThreshold, bloomSmoothing, bloomRadius, bloomLevels } = SCENE_CONFIG.postprocessing;
    const uniforms = () => ({ source: { value: null }, texel: { value: new THREE.Vector2() }, threshold: { value: new THREE.Vector2(bloomThreshold, bloomSmoothing) } });
    this.first = new FullscreenPass('bloom-bright', SHRINK, uniforms(), { defines: { BRIGHT_ONLY: '' } });
    this.shrink = new FullscreenPass('bloom-shrink', SHRINK, uniforms());
    this.grow = new FullscreenPass('bloom-grow', GROW, uniforms(), { mix: bloomRadius });
    this.levels = Array.from({ length: bloomLevels }, () => colorTarget(true));
    this.texture = this.levels[0].texture;
  }

  setSize(width, height) {
    this.levels.forEach((level, i) => level.setSize(Math.max(1, Math.round(width / 2 ** (i + 1))), Math.max(1, Math.round(height / 2 ** (i + 1)))));
  }

  render(gl, scene) {
    const step = (pass, from, to) => {
      pass.uniforms.source.value = from.texture;
      pass.uniforms.texel.value.set(1 / from.width, 1 / from.height);
      pass.draw(gl, to);
    };
    this.levels.forEach((level, i) => step(i ? this.shrink : this.first, i ? this.levels[i - 1] : scene, level));
    for (let i = this.levels.length - 1; i > 0; i -= 1) step(this.grow, this.levels[i], this.levels[i - 1]);
  }

  dispose() {
    [this.first, this.shrink, this.grow, ...this.levels].forEach((x) => x.dispose());
  }
}
