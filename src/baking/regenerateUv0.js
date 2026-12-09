import { BufferAttribute } from 'three';
import { boxProjectUVs } from '@/utils/boxProjectUVs';

/**
 * Rebuild the tiled-PBR uv0 (meters) for baked geometry that only carries the
 * lightmap UVs. 'quad' = the shell QuadBuilder convention (world-space, face-
 * oriented); 'box' = WorldBox box projection in local space (tile 1 m).
 * `worldGeo` provides world-space positions for the 'quad' mode.
 */
export function regenerateUv0(geo, mode, worldGeo) {
  const count = geo.attributes.position.count;
  const uv = new Float32Array(count * 2);
  geo.setAttribute('uv', new BufferAttribute(uv, 2));
  if (mode === 'box') {
    boxProjectUVs(geo, 1);
    return;
  }
  const p = worldGeo.attributes.position;
  const n = worldGeo.attributes.normal;
  for (let i = 0; i < count; i += 1) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const nx = n.getX(i);
    const ny = n.getY(i);
    const nz = n.getZ(i);
    let u;
    let v;
    if (Math.abs(ny) > 0.5) { u = x; v = ny > 0 ? -z : z; }
    else if (Math.abs(nx) > 0.5) { u = nx > 0 ? -z : z; v = y; }
    else { u = nz > 0 ? x : -x; v = y; }
    uv[i * 2] = u;
    uv[i * 2 + 1] = v;
  }
  geo.attributes.uv.needsUpdate = true;
}
