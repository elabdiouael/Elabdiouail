import * as THREE from 'three';

/** Little eight-pointed stars that twinkle, sink and go out. One draw; works with and without the film pipeline. */
export function createStarDustMaterial({ seconds, size, sink }) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uNow: { value: 0 }, uPixels: { value: 1 } },
    vertexShader: /* glsl */ `
attribute vec3 aTint;
attribute vec2 aBorn; // when, and a number of its own 0..1
uniform float uNow;
uniform float uPixels;
varying vec3 vTint;
varying float vLife;
varying float vTurn;
void main() {
  float age = (uNow - aBorn.x) / ${seconds.toFixed(2)};
  vLife = age < 0.0 || age > 1.0 ? 0.0 : min(1.0, age * 8.0) * (1.0 - age) * (0.65 + 0.35 * sin(uNow * 9.0 + aBorn.y * 40.0));
  vTint = aTint;
  vTurn = aBorn.y * 6.0 + age * 2.0;
  vec4 eye = viewMatrix * vec4(position - vec3(0.0, age * age * ${sink.toFixed(3)}, 0.0), 1.0);
  gl_Position = projectionMatrix * eye;
  gl_PointSize = vLife > 0.0 ? mix(${size[0].toFixed(4)}, ${size[1].toFixed(4)}, aBorn.y) * uPixels / max(0.3, -eye.z) : 0.0;
}`,
    fragmentShader: /* glsl */ `
varying vec3 vTint;
varying float vLife;
varying float vTurn;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  p = mat2(cos(vTurn), -sin(vTurn), sin(vTurn), cos(vTurn)) * p;
  vec2 q = vec2(p.x + p.y, p.x - p.y) * 0.7071;
  float star = min(max(abs(p.x), abs(p.y)), max(abs(q.x), abs(q.y)));
  float a = (1.0 - smoothstep(0.52, 0.66, star)) * vLife;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vTint * 1.6, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  });
}
