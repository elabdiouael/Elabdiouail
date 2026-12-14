import * as THREE from 'three';
import { buildFormations } from '@/portfolio2d/components/background/InteractiveBackground/formations';
import { hash, makeTransform, paletteColors } from '@/portfolio2d/components/background/InteractiveBackground/swarmMath';

/**
 * All per-tile buffers the swarm mutates every frame, created once per tile
 * count (kept out of React state so the frame loop allocates nothing).
 */
export function createSwarmWork(n, cfg, starShare) {
  const isStar = new Uint8Array(n);
  const slot = new Uint16Array(n);
  let stars = 0;
  let squares = 0;
  for (let i = 0; i < n; i += 1) {
    isStar[i] = hash(i * 1.93) < starShare ? 1 : 0;
    slot[i] = isStar[i] ? stars++ : squares++;
  }
  const axis = [];
  for (let i = 0; i < n; i += 1) axis.push(new THREE.Vector3(hash(i + 1) - 0.5, hash(i + 2) - 0.5, hash(i + 3) - 0.5).normalize());
  return {
    n,
    stars,
    squares,
    isStar,
    slot,
    axis,
    stagger: Float32Array.from({ length: n }, (_, i) => hash(i * 5.17)),
    formations: buildFormations(n, cfg.formations),
    push: new Float32Array(n * 3),
    color: new Float32Array(n * 3),
    base: null,
    morph: 0,
    spin: 0,
    ta: makeTransform(),
    tb: makeTransform(),
    pa: new THREE.Vector3(),
    pb: new THREE.Vector3(),
    qa: new THREE.Quaternion(),
    qb: new THREE.Quaternion(),
    qs: new THREE.Quaternion(),
    m: new THREE.Matrix4(),
    s: new THREE.Vector3(),
    hl: new THREE.Color(),
    paletteFor: (palette) => paletteColors(n, palette),
  };
}
