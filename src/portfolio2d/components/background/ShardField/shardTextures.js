import * as THREE from 'three';
import { BUILDERS } from '@/portfolio2d/components/background/ShardField/shardFormations';

/**
 * Builds every formation once and packs them into two float textures, one row
 * per formation: positions (xyz + part id) and directions (xyz + palette index).
 * The vertex shader reads row A and row B with texelFetch and blends them.
 */
export function buildShardTextures(count, formations) {
  const names = Object.keys(formations);
  const rows = names.length;
  const pos = new Float32Array(count * rows * 4);
  const dir = new Float32Array(count * rows * 4);
  names.forEach((name, r) => {
    const f = formations[name];
    const out = BUILDERS[f.builder ?? name](count, f);
    pos.set(out.pos, r * count * 4);
    dir.set(out.dir, r * count * 4);
  });
  const make = (data) => {
    const t = new THREE.DataTexture(data, count, rows, THREE.RGBAFormat, THREE.FloatType);
    t.minFilter = THREE.NearestFilter;
    t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
    return t;
  };
  return { posTex: make(pos), dirTex: make(dir), rowOf: Object.fromEntries(names.map((n, i) => [n, i])) };
}

/** Thin glowing shard: a long flat box (instanced), with per-shard random seeds. */
export function buildShardGeometry(count, size) {
  const box = new THREE.BoxGeometry(size.width, size.length, size.depth);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = box.index;
  geo.setAttribute('position', box.getAttribute('position'));
  geo.setAttribute('normal', box.getAttribute('normal'));
  const ids = new Float32Array(count);
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < count; i += 1) {
    ids[i] = i;
    for (let k = 0; k < 4; k += 1) seeds[i * 4 + k] = Math.random();
  }
  geo.setAttribute('aId', new THREE.InstancedBufferAttribute(ids, 1));
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 4));
  geo.instanceCount = count;
  box.dispose();
  return geo;
}
