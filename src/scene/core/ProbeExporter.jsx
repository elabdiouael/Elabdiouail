'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { createProbeRig, PROBE_ZONES } from '@/scene/lighting/roomProbes';

const TO_EQUIRECT = /* glsl */ `
uniform samplerCube uCube;
varying vec2 vUv;
void main() {
  float phi = (vUv.x - 0.5) * 2.0 * PI;
  float theta = (vUv.y - 0.5) * PI;
  // Same direction ↔ uv mapping as three's equirectUv().
  vec3 dir = vec3(cos(theta) * cos(phi), sin(theta), cos(theta) * sin(phi));
  gl_FragColor = vec4(textureCube(uCube, dir).rgb, 1.0);
}`;

/** `?snap` only: hands each room's reflections to scripts/bake-probes.mjs as float panoramas. */
export function ProbeExporter() {
  const get = useThree((s) => s.get);
  useEffect(() => {
    window.__galleryProbes = (width) => {
      const { gl, scene } = get();
      const height = width / 2;
      const target = new THREE.WebGLRenderTarget(width, height, { type: THREE.FloatType });
      const material = new THREE.ShaderMaterial({
        uniforms: { uCube: { value: null } },
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
        fragmentShader: `#include <common>\n${TO_EQUIRECT}`,
      });
      const quad = new FullScreenQuad(material);
      const rig = createProbeRig(gl, scene);
      const rooms = PROBE_ZONES.map((zone) => {
        rig.capture(zone);
        material.uniforms.uCube.value = rig.cube.texture;
        gl.setRenderTarget(target);
        quad.render(gl);
        gl.setRenderTarget(null);
        const pixels = new Float32Array(width * height * 4);
        gl.readRenderTargetPixels(target, 0, 0, width, height, pixels);
        return [zone, Array.from(pixels, (v) => +v.toPrecision(4))];
      });
      rig.dispose();
      quad.dispose();
      material.dispose();
      target.dispose();
      return Object.fromEntries(rooms);
    };
    return () => { delete window.__galleryProbes; };
  }, [get]);
  return null;
}
