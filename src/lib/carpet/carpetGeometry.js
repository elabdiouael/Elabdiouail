import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CARPET } from '@/config/carpet.config';

const { size: [W, L], segments, fringe } = CARPET;

/** One end of the fringe: loose threads that take their colour from the gold line of the border. */
function threads(end) {
  return Array.from({ length: fringe.count }, (_, i) => {
    const x = ((i + 0.5) / fringe.count - 0.5) * W;
    const thread = new THREE.PlaneGeometry(fringe.width, fringe.length, 1, 2).rotateX(-Math.PI / 2).rotateY(Math.sin(i * 12.9) * 0.16);
    thread.translate(x, 0, end * (L + fringe.length) / 2);
    const { uv } = thread.attributes;
    for (let k = 0; k < uv.count; k += 1) uv.setXY(k, 0.5, 0.0145);
    return thread;
  });
}

/** The cloth, lying flat with its head toward +Z, and its fringe. One geometry, one draw. */
export function buildCarpet() {
  const cloth = new THREE.PlaneGeometry(W, L, ...segments).rotateX(-Math.PI / 2);
  return mergeGeometries([cloth, ...threads(1), ...threads(-1)]);
}
