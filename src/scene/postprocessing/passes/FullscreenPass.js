import * as THREE from 'three';

/** One triangle that covers the screen: no diagonal seam, no overdraw. Shared by every pass. */
const triangle = new THREE.BufferGeometry();
triangle.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

const VERTEX = /* glsl */ `
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;
const HEAD = /* glsl */ `
precision highp float;
precision highp int;
in vec2 vUv;
out vec4 outColor;`;

/** Runs a fragment shader over a whole render target (`null` = the canvas). `mix` = blend it over what is there, 0..1. */
export class FullscreenPass {
  constructor(name, fragmentShader, uniforms, { mix = null, defines = {} } = {}) {
    this.material = new THREE.RawShaderMaterial({
      name, uniforms, defines, vertexShader: VERTEX, fragmentShader: `${HEAD}\n${fragmentShader}`,
      glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, toneMapped: false,
      ...(mix === null ? { blending: THREE.NoBlending } : {
        transparent: true, blending: THREE.CustomBlending, blendAlpha: mix,
        blendSrc: THREE.ConstantAlphaFactor, blendDst: THREE.OneMinusConstantAlphaFactor,
      }),
    });
    this.keeps = mix !== null;
    this.uniforms = uniforms;
    this.mesh = new THREE.Mesh(triangle, this.material);
    this.mesh.frustumCulled = false;
  }

  draw(gl, target) {
    const { autoClear } = gl;
    gl.autoClear = !this.keeps;
    gl.setRenderTarget(target);
    gl.render(this.mesh, camera);
    gl.autoClear = autoClear;
  }

  dispose() {
    this.material.dispose();
  }
}

/** A color buffer without depth. `hdr` = values above 1 and no visible steps in the dark. */
export function colorTarget(hdr) {
  return new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false, type: hdr ? THREE.HalfFloatType : THREE.UnsignedByteType });
}
