import * as THREE from 'three';

/**
 * Moving things that lie on a baked floor (the zellige medallion) are not in the bake
 * themselves: they borrow the light of the floor right under them. Tag the mesh with
 * `userData.lightmapHost = <shell mesh name>`; it needs vertices in world space.
 */
export function findLightmapGuests(scene, shell) {
  const guests = [];
  scene.traverse((mesh) => {
    const host = mesh.userData?.lightmapHost && shell.find((m) => m.name === mesh.userData.lightmapHost);
    if (host) guests.push({ mesh, host });
  });
  return guests;
}

/** Lightmap UVs of `mesh`, read off the flat rectangular `host` floor (first quad). Call after the host has its own. */
export function withHostLightmapUv(mesh, host) {
  const { position: p, uvLm } = host.geometry.attributes;
  // World x,z → lightmap u,v is one affine map, fixed by three corners.
  const world = new THREE.Matrix3().set(p.getX(0), p.getX(1), p.getX(2), p.getZ(0), p.getZ(1), p.getZ(2), 1, 1, 1);
  const uv = new THREE.Matrix3().set(uvLm.getX(0), uvLm.getX(1), uvLm.getX(2), uvLm.getY(0), uvLm.getY(1), uvLm.getY(2), 1, 1, 1);
  const map = uv.multiply(world.invert());
  const { position } = mesh.geometry.attributes;
  const out = new Float32Array(position.count * 2);
  const v = new THREE.Vector3();
  for (let i = 0; i < position.count; i += 1) {
    v.set(position.getX(i), position.getZ(i), 1).applyMatrix3(map);
    out[i * 2] = v.x;
    out[i * 2 + 1] = v.y;
  }
  return new THREE.BufferAttribute(out, 2);
}
