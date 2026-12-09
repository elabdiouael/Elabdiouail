/**
 * Replaces a geometry's UVs with box-projected, world-scaled coordinates so
 * that textures keep a constant real-world density regardless of mesh size
 * (no stretched planks/plaster on long walls). `tileSize` = meters per repeat.
 */
export function boxProjectUVs(geometry, tileSize = 1, offset = [0, 0]) {
  const pos = geometry.attributes.position;
  const nor = geometry.attributes.normal;
  const uv = geometry.attributes.uv;
  if (!pos || !nor || !uv) return geometry;
  const inv = 1 / tileSize;

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ax = Math.abs(nor.getX(i));
    const ay = Math.abs(nor.getY(i));
    const az = Math.abs(nor.getZ(i));
    let u;
    let v;
    if (ay >= ax && ay >= az) {
      u = x;
      v = z;
    } else if (ax >= az) {
      u = z;
      v = y;
    } else {
      u = x;
      v = y;
    }
    uv.setXY(i, u * inv + offset[0], v * inv + offset[1]);
  }
  uv.needsUpdate = true;
  return geometry;
}
