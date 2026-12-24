import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { DEPTH_TOOLS } from './depthTools';
import { colorTarget, FullscreenPass } from './FullscreenPass';

const { aoRadius, aoIntensity, aoBias, aoMaxReach } = SCENE_CONFIG.postprocessing;
const glsl = (n) => Number(n).toFixed(4);

/** How much of the space around each point is filled: ao in r, its distance in g and b. */
const SHADE = (samples) => /* glsl */ `
uniform sampler2D depthMap;
uniform vec2 texel;
${DEPTH_TOOLS}
vec3 pointAt(vec2 uv) {
  float m = metersAt(texture(depthMap, uv).r);
  return vec3((uv * 2.0 - 1.0) * lens.xy * m, -m);
}
void main() {
  float depth = texture(depthMap, vUv).r;
  if (depth >= 1.0) { outColor = vec4(1.0, 1.0, 1.0, 1.0); return; }
  vec3 p = pointAt(vUv);
  // The closer neighbour on each axis is on the same surface.
  vec3 r = pointAt(vUv + vec2(texel.x, 0.0)) - p, l = p - pointAt(vUv - vec2(texel.x, 0.0));
  vec3 t = pointAt(vUv + vec2(0.0, texel.y)) - p, b = p - pointAt(vUv - vec2(0.0, texel.y));
  vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b));

  vec2 reach = min(vec2(${glsl(aoRadius)}) / (2.0 * lens.xy * -p.z), vec2(${glsl(aoMaxReach)}));
  float turn = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float filled = 0.0;
  for (int i = 0; i < ${samples}; i++) {
    float a = turn + float(i) * 2.3999632;
    vec2 uv = vUv + vec2(cos(a), sin(a)) * sqrt((float(i) + 0.5) / ${glsl(samples)}) * reach;
    vec3 v = pointAt(uv) - p;
    float far = length(v) + 1e-4;
    filled += max(0.0, dot(v, n) / far - ${glsl(aoBias)}) * max(0.0, 1.0 - far * far / ${glsl(aoRadius * aoRadius)});
  }
  outColor = vec4(pow(max(0.0, 1.0 - 2.0 * filled / ${glsl(samples)}), ${glsl(aoIntensity)}), packMeters(-p.z), 1.0);
}`;

/** One direction of a small blur that stops at the edges of objects. */
const SOFTEN = /* glsl */ `
uniform sampler2D shade;
uniform vec2 stride;
${DEPTH_TOOLS}
void main() {
  vec4 mid = texture(shade, vUv);
  float here = unpackMeters(mid.gb);
  float sum = mid.r, total = 1.0;
  for (int i = -3; i <= 3; i++) {
    if (i == 0) continue;
    vec4 s = texture(shade, vUv + stride * float(i));
    float w = exp(-float(i * i) * 0.16) * max(0.0, 1.0 - abs(unpackMeters(s.gb) - here) / (0.04 * here + 0.02));
    sum += s.r * w;
    total += w;
  }
  outColor = vec4(sum / total, mid.gb, 1.0);
}`;

/** The soft dark line where a vase meets its plinth. Worked out at half size from the depth buffer. */
export class ContactShadePass {
  constructor(samples) {
    this.lens = new THREE.Vector4();
    const lens = { value: this.lens };
    this.shade = new FullscreenPass('contact-shade', SHADE(samples), { depthMap: { value: null }, texel: { value: new THREE.Vector2() }, lens });
    this.soften = new FullscreenPass('contact-soften', SOFTEN, { shade: { value: null }, stride: { value: new THREE.Vector2() }, lens });
    this.targets = [colorTarget(false), colorTarget(false)];
    // The packed distance must not be blended between two pixels.
    this.targets.forEach(({ texture }) => { texture.minFilter = texture.magFilter = THREE.NearestFilter; });
    this.texture = this.targets[0].texture;
    this.size = new THREE.Vector2();
  }

  setSize(width, height) {
    this.size.set(Math.max(1, width >> 1), Math.max(1, height >> 1));
    this.targets.forEach((t) => t.setSize(this.size.x, this.size.y));
    this.shade.uniforms.texel.value.set(1 / width, 1 / height);
  }

  render(gl, depthTexture, camera) {
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.getEffectiveFOV() / 2));
    this.lens.set(tan * camera.aspect, tan, camera.near, camera.far);
    const [a, b] = this.targets;
    this.shade.uniforms.depthMap.value = depthTexture;
    this.shade.draw(gl, a);
    const { shade, stride } = this.soften.uniforms;
    shade.value = a.texture;
    stride.value.set(1 / this.size.x, 0);
    this.soften.draw(gl, b);
    shade.value = b.texture;
    stride.value.set(0, 1 / this.size.y);
    this.soften.draw(gl, a);
  }

  dispose() {
    [this.shade, this.soften, ...this.targets].forEach((x) => x.dispose());
  }
}
