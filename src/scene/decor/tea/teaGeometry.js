import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DETAILS } from '@/config/details.config';

const { tray, glass: G, glasses } = DETAILS.tea;

const lathe = (points, segments = 40) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);
const smooth = (points, samples = 36) =>
  new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(samples).map((p) => [Math.max(0, p.x), p.y]);
const tube = (points, radius) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p, 0))), 28, radius, 10);
const ring = (radius, thick, y) => new THREE.TorusGeometry(radius, thick, 8, 40).rotateX(Math.PI / 2).translate(0, y, 0);
/** One copy per glass, or for the glasses given by index. */
const each = (make, which = glasses.keys()) => mergeGeometries([...which].map((i) => make(i).translate(glasses[i][0], tray.height, glasses[i][1])));

/** Where the tea leaves the spout, in the pot's own space (its foot is the origin). */
export const SPOUT_TIP = [0.126, 0.126];

/** The berrad: footed belly, domed lid, swan-neck spout toward +x, looped handle. */
export function buildPot() {
  const body = smooth([[0.034, 0.004], [0.03, 0.012], [0.046, 0.026], [0.061, 0.048], [0.062, 0.064], [0.052, 0.086], [0.037, 0.102], [0.035, 0.108]]);
  const lid = smooth([[0.039, 0.109], [0.034, 0.122], [0.018, 0.139], [0.006, 0.146], [0.0105, 0.154], [0.006, 0.163], [0, 0.17]]);
  return mergeGeometries([
    lathe([[0, 0], [0.036, 0], [0.036, 0.004], ...body]),
    lathe(lid),
    ring(0.038, 0.0022, 0.108),
    ring(0.0625, 0.0014, 0.056),
    tube([[0.05, 0.036], [0.08, 0.05], [0.094, 0.088], SPOUT_TIP], 0.0075),
    tube([[-0.044, 0.094], [-0.082, 0.104], [-0.099, 0.068], [-0.055, 0.034]], 0.0052),
  ]);
}

/** Tray with a raised rim. */
export const buildTray = () => {
  const { radius: r, height: h } = tray;
  return lathe([[0, 0], [r * 0.9, 0], [r, h * 1.7], [r * 0.985, h * 1.8], [r * 0.9, h * 0.6], [r * 0.5, h], [0, h]], 64);
};

/** Tapered tea glasses, tinted one by one. */
export function buildGlasses(colors) {
  return each((i) => {
    const g = lathe([[G.base, 0], [G.radius * 0.92, G.height * 0.55], [G.radius, G.height]], 28);
    const c = new THREE.Color(colors[i % colors.length]);
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).map((_, k) => c.toArray()[k % 3]), 3));
    return g;
  });
}

/** Gold bands of the glasses. */
export const buildBands = () => each(() => mergeGeometries([ring(G.radius, 0.0011, G.height), ring(G.radius * 0.945, 0.0014, G.height * 0.6), ring(G.base, 0.0016, 0.001)]));

/** Tea of one glass, 1 m high: its level is the mesh's scale. */
export const buildTea = () => new THREE.CylinderGeometry(G.radius * 0.9, G.base * 0.92, 1, 24).translate(0, 0.5, 0);

/** A sprig of mint standing in each of the full glasses. */
export function buildMint() {
  const leaf = (k) => new THREE.SphereGeometry(0.012, 10, 6).scale(1, 0.22, 0.6).rotateZ(0.7).translate(0.009, 0, 0).rotateY(k * 1.9).translate(0, G.height * (0.86 + 0.09 * k), 0);
  return each(() => mergeGeometries([0, 1, 2, 3].map(leaf)), [1, 2]);
}
