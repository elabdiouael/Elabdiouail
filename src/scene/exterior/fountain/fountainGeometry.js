import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DETAILS } from '@/config/details.config';
import { tileNoise } from '@/lib/zellige';

const { basin, bowl, petals, colors } = DETAILS.fountain;
const SIDES = 8;
/** Turns a flat side of the octagon toward the lounge. */
const FACE = Math.PI / SIDES;

const lathe = (points, segments) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);

/** Sharp edges between the faces. */
function faceted(geometry) {
  const flat = geometry.toNonIndexed();
  flat.computeVertexNormals();
  geometry.dispose();
  return flat;
}

/** The eight tiled faces; the tile picture covers each one. */
export function buildBasinWall() {
  const width = 2 * basin.radius * Math.sin(FACE);
  const inner = basin.radius * Math.cos(FACE);
  return mergeGeometries(Array.from({ length: SIDES }, (_, i) =>
    new THREE.PlaneGeometry(width, basin.wall + 0.03).translate(0, (basin.wall - 0.03) / 2, inner).rotateY(i * 2 * FACE)));
}

/** Everything carved from marble: rim, column and the scalloped bowl. */
export function buildMarble() {
  const { radius: r, wall, rim, rimHeight } = basin;
  const top = wall + rimHeight;
  const edge = faceted(lathe([[r - rim, wall - 0.12], [r - rim, top - 0.01], [r - rim + 0.012, top], [r + 0.03, top], [r + 0.045, top - 0.014], [r + 0.045, wall + 0.012], [r - 0.004, wall - 0.006]].reverse(), SIDES)).rotateY(FACE);
  const { radius: R, lip } = bowl;
  const column = lathe([[0.13, 0.24], [0.13, 0.33], [0.085, 0.36], [0.05, 0.42], [0.043, 0.5], [0.07, 0.585], [0.072, 0.605], [0.043, 0.68], [0.05, 0.75], [0.1, lip - 0.115]], 36).toNonIndexed();
  const dish = lathe([[0.08, lip - 0.125], [R * 0.5, lip - 0.105], [R * 0.82, lip - 0.055], [R * 0.98, lip - 0.012], [R, lip], [R * 0.95, lip - 0.004], [R * 0.78, lip - 0.045], [R * 0.4, lip - 0.078], [0, lip - 0.08]], 96);
  const p = dish.attributes.position;
  for (let i = 0; i < p.count; i += 1) {
    const d = Math.hypot(p.getX(i), p.getZ(i));
    const k = 1 + bowl.depth * Math.cos(Math.atan2(p.getZ(i), p.getX(i)) * bowl.scallops) * THREE.MathUtils.smoothstep(d, R * 0.35, R);
    p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k);
  }
  dish.computeVertexNormals();
  return mergeGeometries([edge, column, dish.toNonIndexed()]);
}

/** Brass pomegranate the water rises from. */
export const buildFinial = () => lathe([[0.034, bowl.lip - 0.08], [0.02, bowl.lip - 0.03], [0.034, bowl.lip + 0.02], [0.03, bowl.lip + 0.05], [0.012, bowl.lip + 0.068], [0.016, bowl.lip + 0.085], [0, bowl.lip + 0.08]], 24);

/** Still water in the basin and in the bowl. */
export const buildSurfaces = () => mergeGeometries([
  new THREE.CircleGeometry(basin.radius - basin.rim + 0.01, SIDES).rotateX(-Math.PI / 2).rotateY(FACE).translate(0, basin.water, 0),
  new THREE.CircleGeometry(bowl.radius * 0.95, 48).rotateX(-Math.PI / 2).translate(0, bowl.water, 0),
]);

/** Rose petals floating in the basin, around the column. */
export function buildPetals() {
  const color = new THREE.Color();
  return mergeGeometries(Array.from({ length: petals.count }, (_, i) => {
    const petal = new THREE.CircleGeometry(petals.size * (0.75 + 0.5 * tileNoise(i, 1)), 9).scale(1, 0.72, 1).rotateX(-Math.PI / 2);
    const p = petal.attributes.position;
    for (let k = 0; k < p.count; k += 1) p.setY(k, 14 * (p.getX(k) ** 2 + p.getZ(k) ** 2));
    petal.computeVertexNormals();
    color.set(colors.petals[i % colors.petals.length]);
    petal.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: p.count }, () => color.toArray()).flat(), 3));
    const angle = tileNoise(i, 2) * 2 * Math.PI;
    const away = 0.19 + 0.2 * tileNoise(i, 3);
    return petal.rotateY(tileNoise(i, 4) * 6).translate(Math.cos(angle) * away, basin.water + 0.004, Math.sin(angle) * away);
  }));
}
