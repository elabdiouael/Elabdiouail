import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DETAILS } from '@/config/details.config';

const { basin, bowl } = DETAILS.fountain;
const SEGMENTS = 72;

const lathe = (points, segments = SEGMENTS) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);

/** The drum: one block of honed stone with a softened rim, and the stem of the bowl. */
export function buildDrum() {
  const { radius: r, wall, rim, rimHeight } = basin;
  const top = wall + rimHeight;
  return mergeGeometries([
    lathe([[r, -0.03], [r, top - 0.014], [r - 0.004, top - 0.004], [r - 0.014, top], [r - rim + 0.012, top], [r - rim, top - 0.01], [r - rim, wall - 0.12]]),
    lathe([[0.075, 0.24], [0.06, 0.4], [0.045, 0.6], [0.05, bowl.lip - 0.14], [0.1, bowl.lip - 0.112]], 36),
  ]);
}

/** The bowl: a shallow dish with a thin lip, the same curve inside and out. */
export function buildBowl() {
  const { radius: R, lip } = bowl;
  return lathe([[0, lip - 0.12], [R * 0.4, lip - 0.112], [R * 0.75, lip - 0.07], [R * 0.95, lip - 0.022], [R, lip - 0.004], [R * 0.99, lip], [R * 0.94, lip - 0.014], [R * 0.72, lip - 0.052], [R * 0.4, lip - 0.082], [0, lip - 0.088]]);
}

/** The brass nozzle the water rises from. */
export const buildSpout = () => lathe([[0.016, bowl.lip - 0.09], [0.012, bowl.lip + 0.05], [0.009, bowl.lip + 0.078], [0, bowl.lip + 0.078]], 20);

/** Still water in the drum and in the bowl. */
export const buildSurfaces = () => mergeGeometries([
  new THREE.CircleGeometry(basin.radius - basin.rim + 0.004, SEGMENTS).rotateX(-Math.PI / 2).translate(0, basin.water, 0),
  new THREE.CircleGeometry(bowl.radius * 0.95, 48).rotateX(-Math.PI / 2).translate(0, bowl.water, 0),
]);
