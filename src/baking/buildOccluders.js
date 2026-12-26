import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ATMOSPHERE } from '@/config/atmosphere.config';
import { CAREER_WALL } from '@/config/career.config';
import { CINEMA } from '@/config/cinema.config';
import { FURNITURE } from '@/config/furniture.config';
import { MUSEUM } from '@/config/museum.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { CAREER_FACE, CAREER_NICHES, CAREER_TURN } from '@/data/careerNiches';
import { PROJECTS } from '@/data/exhibitRegistry';
import { subtractHole } from '@/scene/architecture/geometry/buildCeilings';
import { buildWallCores, buildWallShell } from '@/scene/architecture/geometry/buildWallShell';
import { buildSkylightParts } from '@/scene/architecture/geometry/skylightLayout';
import { buildSlatMatrices } from '@/scene/architecture/slatLayout';
import { buildCurtain } from '@/scene/cinema/geometry/buildCurtain';
import { HALL } from '@/scene/cinema/geometry/buildHallShell';
import { buildSeat } from '@/scene/cinema/geometry/buildSeat';
import { buildSeatLayout, SEAT_ROT_Y } from '@/scene/cinema/geometry/seatLayout';

/** Bake-only roof fill: height above the tallest room, clearance to ceilings and wells (m). */
const ROOF = { rise: 0.4, gap: 0.02 };

/** [cx, cy, cz, w, h, d] boxes merged into one named occluder. */
const boxes = (name, albedo, list) => ({
  name: `occ_${name}`,
  albedo,
  geometry: mergeGeometries(list.map(([x, y, z, w, h, d]) => new THREE.BoxGeometry(w, h, d).translate(x, y, z))),
});

const instances = (name, albedo, geometry, matrices) => ({
  name: `occ_${name}`,
  albedo,
  geometry: mergeGeometries(matrices.map((m) => geometry.clone().applyMatrix4(m))),
});

/** Courtyard walls, ground and pergola: they shape the daylight entering the lounge. */
function courtyard() {
  const c = MUSEUM.courtyard;
  const a = ATMOSPHERE.courtyard;
  const w = c.x[1] - c.x[0];
  const d = c.z[1] - c.z[0];
  const cz = (c.z[0] + c.z[1]) / 2;
  const p = c.pergola;
  const slats = [];
  for (let z = p.z[0]; z <= p.z[1]; z += p.slatPitch) slats.push([(p.x[0] + p.x[1]) / 2, p.y, z, p.x[1] - p.x[0], p.slat[1], p.slat[0]]);
  return [
    boxes('yard_walls', a.wallColor, [
      [0, c.wallHeight / 2, c.z[0] - 0.15, w + 0.6, c.wallHeight, 0.3],
      ...[-1, 1].map((s) => [s * (w / 2 + 0.15), c.wallHeight / 2, cz, 0.3, c.wallHeight, d]),
    ]),
    boxes('yard_ground', '#8b8172', [[0, c.groundY - 0.05, cz, w, 0.1, d]]),
    boxes('pergola', a.cedarColor, slats),
  ];
}

/**
 * Fills the void above every ceiling and caps the open wall tops, leaving only the
 * skylight wells (the walls get solid cores too). Without it the sky leaks inside the walls and bleeds into the
 * lightmap texels along each ceiling line.
 */
function roof() {
  const { zones, skylights, wallThickness, bounds } = MUSEUM;
  const top = Math.max(...Object.values(zones).map((z) => z.h)) + ROOF.rise;
  const grow = ([a, b], [lo, hi], by) => [a <= lo ? a - by : a, b >= hi ? b + by : b];
  return boxes('roof', '#777777', Object.entries(zones).flatMap(([name, zone]) => {
    const rect = { x: grow(zone.x, [bounds.minX, bounds.maxX], wallThickness / 2), z: grow(zone.z, [bounds.minZ, bounds.maxZ], wallThickness / 2) };
    const well = skylights.find((s) => s.zone === name);
    const hole = well && { x: [well.x[0] - ROOF.gap, well.x[1] + ROOF.gap], z: [well.z[0] - ROOF.gap, well.z[1] + ROOF.gap] };
    return (hole ? subtractHole(rect, hole) : [rect]).map(({ x, z }) => {
      const y0 = zone.h + ROOF.gap;
      return [(x[0] + x[1]) / 2, (y0 + top) / 2, (z[0] + z[1]) / 2, x[1] - x[0], top - y0, z[1] - z[0]];
    });
  }));
}

/**
 * Everything procedural that casts shadows or bounces light but is not itself
 * lightmapped: slats, skylight louvers, cinema seats, curtains, screens, rugs,
 * courtyard. Scanned models are listed separately by `buildBakeProps`.
 */
export function buildOccluders() {
  const { seats, curtains: c, screen, colors } = CINEMA;
  const { station } = SCENE_CONFIG;
  const seat = buildSeat(seats.size);
  const turn = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), SEAT_ROT_Y);
  const seatMatrices = buildSeatLayout().map((s) => new THREE.Matrix4().compose(new THREE.Vector3(s.x, s.y, s.z), turn, new THREE.Vector3(1, 1, 1)));
  const cloth = buildCurtain({ ...c, height: c.y[1] - c.y[0] });
  const drapes = [-1, 1].map((s) => new THREE.Matrix4().makeTranslation(s < 0 ? HALL.x[0] + c.width / 2 : HALL.x[1] - c.width / 2, c.y[0], HALL.z[0] + 0.22));
  const screens = PROJECTS.map((p) => {
    const n = [Math.sin(p.rotation[1]), Math.cos(p.rotation[1])];
    const [w, h] = p.hero ? [screen.w, screen.h] : [p.screen.w, p.screen.h];
    const out = p.hero ? screen.standoff / 2 : 0.05;
    return [p.position[0] + n[0] * out, p.position[1], p.position[2] + n[1] * out, Math.abs(n[1]) > 0.5 ? w : station.depth, h, Math.abs(n[1]) > 0.5 ? station.depth : w];
  });
  return [
    instances('slats', SCENE_CONFIG.colors.oak, new THREE.BoxGeometry(1, 1, 1), buildSlatMatrices()),
    instances('seats', colors.velvet, seat.velvet, seatMatrices),
    instances('seat_trim', colors.trim, seat.trim, seatMatrices),
    instances('curtains', colors.curtain, cloth, drapes),
    boxes('screens', '#050505', screens),
    boxes('louvers', SCENE_CONFIG.colors.steel, MUSEUM.skylights.flatMap((s) => buildSkylightParts(s).parts.map((p) => [...p.pos, ...p.size]))),
    boxes('rugs', '#9a866c', FURNITURE.rugs.map((r) => [r.center[0], 0.006, r.center[1], r.size[0], 0.012, r.size[1]])),
    { name: 'occ_reveal', albedo: SCENE_CONFIG.colors.reveal, geometry: buildWallShell().reveal },
    roof(),
    boxes('wall_cores', '#777777', buildWallCores(ROOF.gap)),
    ...courtyard(),
  ].map((o) => ({ ...o, group: 'occluder' }));
}

/** Scanned models as Blender placements (the baker imports and grounds each GLB itself). */
export function buildBakeProps(assets) {
  const file = (slot) => assets.models[slot].path.replace(/^.*\/assets\//, 'assets/');
  const place = (slot, height, pos, rotY) => ({ file: file(slot), nodes: assets.models[slot].nodes || null, height, pos, rotY });
  const { niche, objectLine } = CAREER_WALL;
  // Modelled where they stand: kept at their own size and origin.
  const career = CAREER_NICHES.map(({ id, z }) => ({ file: file('careerObjects'), nodes: [id], exact: true, pos: [CAREER_FACE - niche.depth + objectLine, niche.y[0], z], rotY: CAREER_TURN }));
  return [
    ...career,
    ...FURNITURE.models.map((m) => place(m.slot, m.height, m.planter ? [m.pos[0], FURNITURE.planters[m.planter].height - FURNITURE.planters.soilInset, m.pos[2]] : m.pos, m.rotY)),
    ...FURNITURE.plinths.filter((p) => p.object).map((p) => place(p.object.slot, p.object.height, [p.pos[0], p.size[1], p.pos[2]], p.object.rotY)),
  ];
}
