import * as THREE from 'three';
import { FURNITURE } from '@/config/furniture.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { BAKE_GROUPS, SHELL_NAMES, UV_MODES } from '@/baking/bakeRegistry';
import { buildCeilings } from '@/scene/architecture/geometry/buildCeilings';
import { buildFloor } from '@/scene/architecture/geometry/buildFloor';
import { buildWallShell } from '@/scene/architecture/geometry/buildWallShell';

/**
 * Pure (DOM-free) rebuild of the static bakeable shell from the same builders and
 * config the runtime uses: [{ name, group, uvMode, albedo, geometry }], every
 * geometry in WORLD space. Runs in the browser and in Node (export script).
 */
function accentBodies() {
  const { grounding: g, reception: r, skills: k } = SCENE_CONFIG;
  const v = FURNITURE.vignette.console;
  const list = [
    { name: 'shell_desk_reception', pos: r.position, size: [r.w, r.h, r.d], albedo: SCENE_CONFIG.colors.concrete },
    { name: 'shell_monolith_skills', pos: k.position, size: [k.w, k.h, k.d], albedo: SCENE_CONFIG.colors.concrete },
    { name: 'shell_console_lounge', pos: v.pos, size: v.size, albedo: v.color },
    ...FURNITURE.plinths.map((p) => ({ name: `shell_plinth_${p.key}`, pos: p.pos, size: p.size, albedo: FURNITURE.plinthColor })),
  ];
  return list.map(({ name, pos, size, albedo }) => {
    const [w, h, d] = size;
    const bodyH = h - g.toeHeight - g.capHeight;
    const geometry = new THREE.BoxGeometry(w, bodyH, d);
    geometry.translate(pos[0], g.toeHeight + bodyH / 2, pos[2]);
    return { name, group: 'architecture_accents', uvMode: UV_MODES.box, albedo, geometry };
  });
}

export function buildBakeShell() {
  const { colors } = SCENE_CONFIG;
  const walls = buildWallShell();
  const ceilings = buildCeilings();
  const entries = [
    ...Object.entries(walls.finishes).map(([finish, geometry]) => ({
      name: SHELL_NAMES.wall(finish), group: 'walls_ceilings', uvMode: UV_MODES.quad, albedo: colors[finish], geometry,
    })),
    { name: SHELL_NAMES.reveal, group: 'walls_ceilings', uvMode: UV_MODES.quad, albedo: colors.reveal, geometry: walls.reveal },
    { name: SHELL_NAMES.ceiling('light'), group: 'walls_ceilings', uvMode: UV_MODES.quad, albedo: colors.ceiling, geometry: ceilings.light },
    { name: SHELL_NAMES.ceiling('dark'), group: 'walls_ceilings', uvMode: UV_MODES.quad, albedo: colors.ceilingDark, geometry: ceilings.dark },
    { name: SHELL_NAMES.floor, group: 'floors', uvMode: UV_MODES.quad, albedo: colors.floorStone, geometry: buildFloor() },
    ...accentBodies(),
  ];
  return entries.filter((e) => BAKE_GROUPS.includes(e.group) && e.geometry.index?.count !== 0);
}

/** THREE.Scene holding the shell meshes (named, with a flat albedo material for the bake). */
export function buildBakeScene(entries = buildBakeShell()) {
  const scene = new THREE.Scene();
  entries.forEach((e) => {
    const material = new THREE.MeshStandardMaterial({ color: e.albedo, roughness: 1, metalness: 0, name: `${e.name}_mat` });
    const mesh = new THREE.Mesh(e.geometry, material);
    mesh.name = e.name;
    mesh.userData = { bakeGroup: e.group, uvMode: e.uvMode };
    scene.add(mesh);
  });
  return scene;
}
