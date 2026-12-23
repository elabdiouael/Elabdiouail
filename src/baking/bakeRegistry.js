/**
 * Deterministic registry of the static, bakeable architectural shell.
 * Every bakeable mesh carries a unique `name` and `userData.bakeGroup`; the
 * exporter, the Blender baker and the runtime loader all key on these names.
 * Dynamic / transparent / emissive things (door leaves, video screens, glass,
 * foliage, dust, LED strips) are never registered, so they stay interactive.
 */
export const BAKE_GROUPS = ['walls_ceilings', 'floors', 'architecture_accents', 'cinema'];

/** What the second lightmap layer of a group holds (the first is always the fixtures). */
export const LAYER_B = { default: 'daylight', cinema: 'film' };

export const SHELL_NAMES = {
  wall: (finish) => `shell_walls_${finish}`,
  reveal: 'shell_reveal',
  ceiling: (tone) => `shell_ceiling_${tone}`,
  floor: (section) => `shell_floor_${section}`,
  hall: (part) => `shell_hall_${part}`,
};

/** userData for a bakeable mesh (spread onto the mesh's `userData`). */
export const bakeTag = (group) => ({ bakeGroup: group });

export function isBakeable(object) {
  return Boolean(object.isMesh && !object.isInstancedMesh && object.name && BAKE_GROUPS.includes(object.userData?.bakeGroup));
}
