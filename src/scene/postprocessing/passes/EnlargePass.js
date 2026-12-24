import { SCENE_CONFIG } from '@/config/scene.config';
import { GRAIN } from '../filmLook';
import { FullscreenPass } from './FullscreenPass';

/**
 * Edge-adaptive enlargement, after AMD FidelityFX Super Resolution 1.0 (EASU; MIT license,
 * © 2021 Advanced Micro Devices, Inc.). It finds the direction of the edge under each pixel
 * from 12 neighbours and stretches the filter along it, so lines stay thin and clean
 * where plain smoothing would blur them. A light sharpening follows, held within the
 * range of the four closest pixels so it never draws halos.
 */
const FRAGMENT = /* glsl */ `
uniform sampler2D source;
uniform float sharpen;
${GRAIN}
vec3 px(ivec2 p) { return texelFetch(source, clamp(p, ivec2(0), textureSize(source, 0) - 1), 0).rgb; }
float luma(vec3 c) { return c.g + 0.5 * (c.r + c.b); }

void addEdge(inout vec2 dir, inout float len, float w, float up, float left, float mid, float right, float down) {
  float dx = right - left, dy = down - up;
  dir += vec2(dx, dy) * w;
  float lx = clamp(abs(dx) / max(max(abs(right - mid), abs(mid - left)), 1e-5), 0.0, 1.0);
  float ly = clamp(abs(dy) / max(max(abs(down - mid), abs(mid - up)), 1e-5), 0.0, 1.0);
  len += (lx * lx + ly * ly) * w;
}
void addTap(inout vec3 sum, inout float total, vec2 offset, vec2 dir, vec2 stretch, float lobe, float clip, vec3 c) {
  vec2 v = vec2(dot(offset, dir), dot(offset, vec2(-dir.y, dir.x))) * stretch;
  float d2 = min(dot(v, v), clip);
  float b = 0.4 * d2 - 1.0, a = lobe * d2 - 1.0;
  float w = (1.5625 * b * b - 0.5625) * a * a;
  sum += c * w;
  total += w;
}

void main() {
  vec2 at = vUv * vec2(textureSize(source, 0)) - 0.5;
  ivec2 o = ivec2(floor(at));
  vec2 f = at - vec2(o);
  //     b c
  //   e f g h
  //   i j k l
  //     n o
  vec3 b = px(o + ivec2(0, -1)), c = px(o + ivec2(1, -1));
  vec3 e = px(o + ivec2(-1, 0)), F = px(o), g = px(o + ivec2(1, 0)), h = px(o + ivec2(2, 0));
  vec3 i = px(o + ivec2(-1, 1)), j = px(o + ivec2(0, 1)), k = px(o + ivec2(1, 1)), l = px(o + ivec2(2, 1));
  vec3 n = px(o + ivec2(0, 2)), q = px(o + ivec2(1, 2));
  float bL = luma(b), cL = luma(c), eL = luma(e), fL = luma(F), gL = luma(g), hL = luma(h);
  float iL = luma(i), jL = luma(j), kL = luma(k), lL = luma(l), nL = luma(n), qL = luma(q);

  vec2 dir = vec2(0.0);
  float len = 0.0;
  addEdge(dir, len, (1.0 - f.x) * (1.0 - f.y), bL, eL, fL, gL, jL);
  addEdge(dir, len, f.x * (1.0 - f.y), cL, fL, gL, hL, kL);
  addEdge(dir, len, (1.0 - f.x) * f.y, fL, iL, jL, kL, nL);
  addEdge(dir, len, f.x * f.y, gL, jL, kL, lL, qL);
  float size2 = dot(dir, dir);
  dir = size2 < 1.0 / 32768.0 ? vec2(1.0, 0.0) : dir * inversesqrt(size2);
  len = len * len * 0.25;
  float longest = 1.0 / max(abs(dir.x), abs(dir.y));
  vec2 stretch = vec2(1.0 + (longest - 1.0) * len, 1.0 - 0.5 * len);
  float lobe = 0.5 - 0.29 * len, clip = 1.0 / lobe;

  vec3 sum = vec3(0.0);
  float total = 0.0;
  addTap(sum, total, vec2(0.0, -1.0) - f, dir, stretch, lobe, clip, b);
  addTap(sum, total, vec2(1.0, -1.0) - f, dir, stretch, lobe, clip, c);
  addTap(sum, total, vec2(-1.0, 0.0) - f, dir, stretch, lobe, clip, e);
  addTap(sum, total, -f, dir, stretch, lobe, clip, F);
  addTap(sum, total, vec2(1.0, 0.0) - f, dir, stretch, lobe, clip, g);
  addTap(sum, total, vec2(2.0, 0.0) - f, dir, stretch, lobe, clip, h);
  addTap(sum, total, vec2(-1.0, 1.0) - f, dir, stretch, lobe, clip, i);
  addTap(sum, total, vec2(0.0, 1.0) - f, dir, stretch, lobe, clip, j);
  addTap(sum, total, vec2(1.0, 1.0) - f, dir, stretch, lobe, clip, k);
  addTap(sum, total, vec2(2.0, 1.0) - f, dir, stretch, lobe, clip, l);
  addTap(sum, total, vec2(0.0, 2.0) - f, dir, stretch, lobe, clip, n);
  addTap(sum, total, vec2(1.0, 2.0) - f, dir, stretch, lobe, clip, q);

  vec3 color = sum / total;
  color += (color - (F + g + j + k) * 0.25) * sharpen;
  color = clamp(color, min(min(F, g), min(j, k)), max(max(F, g), max(j, k)));
  outColor = vec4(addGrain(color, gl_FragCoord.xy), 1.0);
}`;

/** Developed picture → canvas, when the museum was drawn smaller than the screen. */
export class EnlargePass extends FullscreenPass {
  constructor() {
    super('enlarge', FRAGMENT, {
      source: { value: null },
      sharpen: { value: SCENE_CONFIG.postprocessing.enlargeSharpen },
      grain: { value: 0 },
      grainSeed: { value: 0 },
    });
  }
}
