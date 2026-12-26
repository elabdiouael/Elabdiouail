import * as THREE from 'three';

/**
 * One material for every modelled object: the vertices carry the look (scripts/blender/artifacts/kit.py).
 * color = albedo × occlusion; uv.x = roughness; 1 - uv.y = metalness, above 1 a light of its own.
 */
export function createObjectMaterial() {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true });
  material.defines = { ...material.defines, USE_UV: '' };
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vUv.x, 0.05, 1.0);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = 1.0 - vUv.y > 1.02 ? 0.0 : clamp(1.0 - vUv.y, 0.0, 1.0);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * (-vUv.y > 0.02 ? -vUv.y : 0.0);');
  };
  material.customProgramCacheKey = () => 'object';
  return material;
}

/** The vertex attributes such a material reads, for a geometry of one plain look. */
export function paintObject(geometry, { color, roughness, metalness = 0, glow = 0 }) {
  const count = geometry.attributes.position.count;
  const c = new THREE.Color(color);
  const v = glow ? -glow : 1 - metalness;
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: count }, () => [c.r, c.g, c.b, 1]).flat(), 4));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: count }, () => [roughness, v]).flat(), 2));
  return geometry;
}
