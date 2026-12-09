import * as THREE from 'three';

/**
 * Accumulates axis-aligned quads into one BufferGeometry with world-space UVs
 * in meters (texture `repeat` = 1 / tile). Lets the whole static shell merge into
 * a handful of draw calls while keeping constant texel density everywhere.
 */
export class QuadBuilder {
  constructor() {
    this.positions = [];
    this.normals = [];
    this.uvs = [];
    this.indices = [];
  }

  /** corners in CCW order seen from the side the normal points to. */
  addQuad(corners, normal) {
    const base = this.positions.length / 3;
    const ax = Math.abs(normal[0]);
    const ay = Math.abs(normal[1]);
    corners.forEach(([x, y, z]) => {
      this.positions.push(x, y, z);
      this.normals.push(normal[0], normal[1], normal[2]);
      if (ay > 0.5) this.uvs.push(x, normal[1] > 0 ? -z : z);
      else if (ax > 0.5) this.uvs.push(normal[0] > 0 ? -z : z, y);
      else this.uvs.push(normal[2] > 0 ? x : -x, y);
    });
    this.indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  isEmpty() {
    return this.indices.length === 0;
  }

  build() {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(this.uvs, 2));
    geo.setIndex(this.indices);
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    return geo;
  }
}

/**
 * Adds the faces of an axis-aligned box. `pick(face)` returns the QuadBuilder
 * that receives each face ('px','nx','py','ny','pz','nz') or null to skip it.
 */
export function addBox(min, max, pick) {
  const [x0, y0, z0] = min;
  const [x1, y1, z1] = max;
  const faces = {
    px: [[[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0]],
    nx: [[[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0]],
    py: [[[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [0, 1, 0]],
    ny: [[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0]],
    pz: [[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1]],
    nz: [[[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1]],
  };
  Object.entries(faces).forEach(([key, [corners, normal]]) => {
    const target = pick(key);
    if (target) target.addQuad(corners, normal);
  });
}
