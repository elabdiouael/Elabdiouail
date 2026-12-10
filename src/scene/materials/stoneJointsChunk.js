/**
 * Shader injection for large-format stone tiles laid in running bond:
 * recessed darker joints (with rougher grout) and a subtle per-tile tone shift,
 * computed in world space so one merged floor mesh needs no extra geometry.
 */
export function injectStoneJoints(shader, joints) {
  shader.uniforms.uJointSize = { value: joints.size };
  shader.uniforms.uJointParams = { value: [joints.width, joints.darken, joints.variation] };

  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vJointWorld;')
    .replace(
      '#include <project_vertex>',
      '#include <project_vertex>\n  vJointWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;'
    );

  shader.fragmentShader = shader.fragmentShader
    .replace(
      '#include <common>',
      `#include <common>
varying vec3 vJointWorld;
uniform vec2 uJointSize;
uniform vec3 uJointParams;
float jointMask = 0.0;
float jointTile = 0.5;
float jointHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`
    )
    .replace(
      '#include <map_fragment>',
      `#include <map_fragment>
  {
    vec2 p = vJointWorld.xz / uJointSize;
    float row = floor(p.y);
    p.x += mod(row, 2.0) * 0.5;
    vec2 cell = floor(p);
    vec2 dist = abs(fract(p) - 0.5) * uJointSize;
    vec2 edge = 0.5 * uJointSize - dist;
    float d = min(edge.x, edge.y);
    float aa = fwidth(d) * 1.5;
    jointMask = 1.0 - smoothstep(uJointParams.x * 0.5, uJointParams.x * 0.5 + aa, d);
    jointTile = jointHash(cell + 17.0);
    float tone = 1.0 + (jointHash(cell) - 0.5) * 2.0 * uJointParams.z;
    diffuseColor.rgb *= tone * mix(1.0, uJointParams.y, jointMask);
  }`
    )
    .replace(
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
  roughnessFactor = clamp(roughnessFactor * mix(0.78, 1.22, jointTile), ${(joints.roughnessRange || [0.28, 0.55])[0].toFixed(3)}, ${(joints.roughnessRange || [0.28, 0.55])[1].toFixed(3)});
  roughnessFactor = mix(roughnessFactor, ${(joints.jointRoughness ?? 0.86).toFixed(3)}, jointMask);`
    );
}
