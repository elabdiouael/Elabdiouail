import { MUSEUM } from '@/config/museum.config';
import { addBox, QuadBuilder } from './QuadBuilder';

export const FLOOR_SLAB_DEPTH = 0.3;

/** Top face of the single continuous stone floor slab (world-space UVs in meters). */
export function buildFloor() {
  const { bounds, wallThickness: T } = MUSEUM;
  const half = T / 2;
  const b = new QuadBuilder();
  addBox([bounds.minX - half, -FLOOR_SLAB_DEPTH, bounds.minZ - half], [bounds.maxX + half, 0, bounds.maxZ + half], (f) =>
    f === 'py' ? b : null
  );
  return b.build();
}
