import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * Hanging pleated cloth in its local frame: spans `width` along X, `height` up Y,
 * folds bulge along Z and gather slightly toward the top (uv in meters).
 */
export function buildCurtain({ width, height, folds, amplitude, segments }) {
  const rows = 6;
  const geo = new THREE.PlaneGeometry(1, 1, segments, rows);
  const p = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i += 1) {
    const u = uv.getX(i);
    const v = uv.getY(i);
    const phase = u * folds * Math.PI * 2;
    const swell = amplitude * (1 - 0.35 * v) * (1 + 0.25 * Math.sin(u * 17 + 1));
    p.setXYZ(i, (u - 0.5) * width + Math.sin(phase * 2) * 0.006, v * height, Math.sin(phase + 0.4 * Math.sin(v * 3)) * swell);
    // Cloth length along the folds, so the weave does not stretch.
    uv.setXY(i, u * width * 1.9, v * height);
  }
  geo.computeVertexNormals();
  return geo;
}

/** One geometry from several placed panels: [{ shape: buildCurtain options, pos }]. */
export function mergeCurtains(panels) {
  const parts = panels.map(({ shape, pos }) => buildCurtain(shape).translate(...pos));
  const merged = mergeGeometries(parts);
  parts.forEach((g) => g.dispose());
  return merged;
}
