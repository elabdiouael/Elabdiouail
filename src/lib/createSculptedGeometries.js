import * as THREE from 'three';

/**
 * Sculpted plush cushion with pinched corners, convex stuffed center,
 * stitched piping edge, and organic fabric folds (replaces egg spheres!).
 */
export function createPlushCushionGeometry(
  width = 0.5,
  height = 0.44,
  thickness = 0.18,
  seed = 1
) {
  const geo = new THREE.BoxGeometry(width, height, thickness, 10, 8, 4);
  const pos = geo.attributes.position;
  const hw = width / 2;
  const hh = height / 2;
  const ht = thickness / 2;

  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / hw; // -1..1
    const ny = y / hh; // -1..1
    const nz = z / ht; // -1..1

    // Smooth pillow inflation in center + pinched edges
    const bulgeX = Math.cos(nx * Math.PI * 0.48);
    const bulgeY = Math.cos(ny * Math.PI * 0.48);
    const puff = Math.max(0.18, Math.pow(bulgeX * bulgeY, 0.55));

    // Gentle gravity slump toward the bottom of the pillow
    const slump = (1 - (ny + 1) * 0.5) * 0.08;
    const cornerPinch = Math.pow(Math.abs(nx * ny), 2.4);

    // Subtle organic cloth fold ripples
    const crease =
      Math.sin(nx * 5.2 + seed * 1.7) *
      Math.cos(ny * 4.4 - seed * 1.1) *
      0.008 *
      puff;

    z = z * (0.28 + puff * 0.92 + slump) + Math.sign(nz) * crease;

    // Slightly pull corners out into classic pinched throw-pillow ears
    x *= 1 + cornerPinch * 0.065;
    y *= 1 + cornerPinch * 0.05 - slump * 0.04;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted flat-resting Moroccan Kilim floor pouf puffed vertically along Y
 */
export function createFloorPoufGeometry(width = 0.76, height = 0.34, depth = 0.76) {
  const geo = new THREE.BoxGeometry(width, height, depth, 10, 6, 10);
  const pos = geo.attributes.position;
  const hw = width / 2;
  const hh = height / 2;
  const hd = depth / 2;

  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / hw;
    const ny = y / hh;
    const nz = z / hd;

    // Soft dome bulge on top, flat stable bottom resting on the rug
    const radial = Math.min(1, Math.hypot(nx, nz));
    const dome = Math.cos(radial * Math.PI * 0.45);
    const sideBelly = Math.cos(ny * Math.PI * 0.46);

    if (y > 0) {
      y *= 0.65 + dome * 0.48;
    } else {
      y *= 0.92 + dome * 0.08;
    }
    x *= 0.88 + sideBelly * 0.16;
    z *= 0.88 + sideBelly * 0.16;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Draped pleated linen curtain geometry with sinusoidal cloth folds
 * and graceful gather at the tie-back height (replaces rigid vertical pipes!).
 */
export function createDrapedCurtainGeometry(
  width = 0.68,
  height = 3.4,
  foldCount = 6,
  tieSide = 0
) {
  const segX = 18;
  const segY = 10;
  const geo = new THREE.PlaneGeometry(width, height, segX, segY);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    let x = pos.getX(i);
    const y = pos.getY(i);
    const u = (x + width / 2) / width; // 0..1
    const v = (y + height / 2) / height; // 0 (bottom) .. 1 (top)

    // Sinusoidal vertical pleat folds (deeper near bottom & center)
    const foldAmp = 0.042 + (1 - v) * 0.018;
    let z = Math.sin(u * foldCount * Math.PI * 2) * foldAmp;

    // Optional graceful pinch toward tie-back around 38% height
    if (tieSide !== 0) {
      const distTie = Math.abs(v - 0.38);
      const pinch = Math.exp(-Math.pow(distTie / 0.22, 2));
      const gatherTargetX = tieSide * (width * 0.26);
      x = x * (1 - pinch * 0.42) + gatherTargetX * (pinch * 0.42);
      z *= 1 - pinch * 0.35;
      z += pinch * 0.03;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted glazed Moroccan ceramic amphora vase via LatheGeometry
 * with real lip, tapered neck, rounded belly, and inner wall thickness.
 */
export function createCeramicVaseGeometry() {
  const points = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.072, 0.0),
    new THREE.Vector2(0.078, 0.02),
    new THREE.Vector2(0.118, 0.09),
    new THREE.Vector2(0.126, 0.165),
    new THREE.Vector2(0.104, 0.235),
    new THREE.Vector2(0.068, 0.285),
    new THREE.Vector2(0.062, 0.325),
    new THREE.Vector2(0.076, 0.352), // Flared ceramic rim
    new THREE.Vector2(0.064, 0.355), // Rim top lip
    new THREE.Vector2(0.052, 0.325), // Inner throat wall
    new THREE.Vector2(0.048, 0.25),
    new THREE.Vector2(0.0, 0.24),
  ];
  const geo = new THREE.LatheGeometry(points, 28);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Multi-segment arched botanical leaf blade with central V-midrib crease
 */
export function createBotanicalLeafGeometry(
  length = 0.52,
  maxWidth = 0.2,
  archDrop = 0.14
) {
  const segLen = 8;
  const segW = 2; // left edge, midrib, right edge
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iy = 0; iy <= segLen; iy += 1) {
    const t = iy / segLen; // 0 (stem base) .. 1 (pointed tip)
    // Natural botanical silhouette: narrow stem -> full lobe -> tapered tip
    const halfW = maxWidth * 0.5 * Math.sin(Math.pow(t, 0.72) * Math.PI);
    const z = t * length;
    const archY = Math.sin(t * Math.PI * 0.75) * 0.08 - t * t * archDrop;

    for (let ix = 0; ix <= segW; ix += 1) {
      const s = ix - 1; // -1 (left), 0 (midrib), +1 (right)
      const x = s * halfW;
      // Gentle upward cupping on outer edges for realistic midrib crease
      const cupY = Math.abs(s) * halfW * 0.22;
      positions.push(x, archY + cupY, z);
      uvs.push((s + 1) * 0.5, t);
    }
  }

  for (let iy = 0; iy < segLen; iy += 1) {
    for (let ix = 0; ix < segW; ix += 1) {
      const a = iy * (segW + 1) + ix;
      const b = a + 1;
      const c = a + (segW + 1);
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * 3D Beveled Moroccan Rug Slab with true 0..1 normalized top UVs
 * (Fixes drei RoundedBox world-unit UV tiling!)
 */
export function createBeveledRugGeometry(width, depth, thickness = 0.018) {
  const geo = new THREE.BoxGeometry(width, thickness, depth, 12, 2, 12);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const hw = width / 2;
  const hd = depth / 2;
  const ht = thickness / 2;

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    let y = pos.getY(i);
    const z = pos.getZ(i);

    const edgeFactor = Math.max(Math.abs(x) / hw, Math.abs(z) / hd);
    // Softly bevel the outer perimeter downward to hug the oak floor
    if (y > 0 && edgeFactor > 0.92) {
      const drop = ((edgeFactor - 0.92) / 0.08) * ht * 0.85;
      y -= drop;
      pos.setY(i, y);
    }

    // Strict normalized 0..1 planar UVs across the entire rug footprint
    uv.setXY(i, (x + hw) / width, (z + hd) / depth);
  }

  geo.computeVertexNormals();
  return geo;
}
