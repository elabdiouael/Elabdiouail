import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { FURNITURE } from '@/config/furniture.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { BAKE_GROUPS, SHELL_NAMES } from '@/baking/bakeRegistry';
import { buildCeilings } from '@/scene/architecture/geometry/buildCeilings';
import { buildFloors } from '@/scene/architecture/geometry/buildFloor';
import { buildWallShell } from '@/scene/architecture/geometry/buildWallShell';
import { buildHallShell } from '@/scene/cinema/geometry/buildHallShell';

/** Bodies of the reception desk, skills monolith, lounge console and sculpture plinths. */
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
    return { name, group: 'architecture_accents', albedo, geometry };
  });
}

/**
 * Pure (DOM-free) rebuild of the static bakeable shell from the same builders and
 * config the runtime uses: [{ name, group, albedo, geometry }], every
 * geometry in WORLD space. Runs in the browser and in Node (export script).
 */
export function buildBakeShell() {
  const { colors } = SCENE_CONFIG;
  const walls = buildWallShell();
  const ceilings = buildCeilings();
  const hall = buildHallShell();
  const albedo = { stone: colors.floorStone, parquet: colors.parquet, carpet: CINEMA.colors.carpet };
  const quad = (name, group, color, geometry) => ({ name, group, albedo: color, geometry });
  const entries = [
    ...Object.entries(walls.finishes).map(([finish, geometry]) =>
      quad(SHELL_NAMES.wall(finish), finish === 'charcoal' ? 'cinema' : 'walls_ceilings', colors[finish], geometry)),
    quad(SHELL_NAMES.ceiling('light'), 'walls_ceilings', colors.ceiling, ceilings.light),
    quad(SHELL_NAMES.ceiling('dark'), 'cinema', colors.ceilingDark, ceilings.dark),
    ...buildFloors().map((s) => quad(SHELL_NAMES.floor(s.key), s.key === 'cinema' ? 'cinema' : 'floors', albedo[s.finish], s.geometry)),
    quad(SHELL_NAMES.hall('tiers'), 'cinema', CINEMA.colors.carpet, hall.tiers),
    quad(SHELL_NAMES.hall('panels'), 'cinema', CINEMA.colors.fabric, hall.panels),
    quad(SHELL_NAMES.hall('timber'), 'cinema', CINEMA.colors.timber, hall.timber),
    quad(SHELL_NAMES.hall('raft'), 'cinema', CINEMA.colors.raft, hall.raft),
    ...accentBodies(),
  ];
  return entries.filter((e) => BAKE_GROUPS.includes(e.group) && e.geometry.index?.count !== 0);
}

/** THREE.Scene holding named meshes with a flat albedo material each (shell + occluders). */
export function buildBakeScene(entries = buildBakeShell()) {
  const scene = new THREE.Scene();
  entries.forEach((e) => {
    const material = new THREE.MeshStandardMaterial({ color: e.albedo, roughness: 1, metalness: 0, name: `${e.name}_mat` });
    const mesh = new THREE.Mesh(e.geometry, material);
    mesh.name = e.name;
    scene.add(mesh);
  });
  return scene;
}
