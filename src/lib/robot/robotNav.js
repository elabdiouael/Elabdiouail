import { CINEMA } from '@/config/cinema.config';
import { FURNITURE } from '@/config/furniture.config';
import { MUSEUM } from '@/config/museum.config';
import { ROBOT } from '@/config/robot.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { floorHeightAt } from '@/lib/walkableArea';

const R = ROBOT.follow.clearance;
const HALF_WALL = MUSEUM.wallThickness / 2;
const STEP = 0.15;

const rect = (x, z, w, d, top, rotY = 0) => ({ x, z, hw: w / 2, hd: d / 2, top, cos: Math.cos(rotY), sin: Math.sin(rotY) });

/** Everything standing on the floor, as rotated rectangles with a top height. */
function buildObstacles() {
  const { reception: desk, skills } = SCENE_CONFIG;
  const { models, plinths, planters, nook, vignette } = FURNITURE;
  const { seats, stage } = CINEMA;
  return [
    ...models.filter((m) => m.shadow).map((m) => rect(m.pos[0], m.pos[2], m.shadow[0], m.shadow[1], m.height + (m.planter ? planters[m.planter].height : 0), m.rotY)),
    ...plinths.map((p) => rect(p.pos[0], p.pos[2], p.size[0], p.size[2], p.size[1] + (p.object?.height ?? 0))),
    rect(desk.position[0], desk.position[2], desk.w, desk.d, desk.h + desk.terminal.size[1]),
    rect(skills.position[0], skills.position[2], skills.w, skills.d, skills.h + skills.vitrine.height),
    rect(nook.table.pos[0], nook.table.pos[2], nook.table.topRadius * 2, nook.table.topRadius * 2, nook.table.height + nook.lamp.height),
    rect(vignette.console.pos[0], vignette.console.pos[2], vignette.console.size[0], vignette.console.size[2], vignette.console.size[1]),
    rect(vignette.lamp.pos[0], vignette.lamp.pos[2], 0.4, 0.4, vignette.lamp.height),
    ...seats.rows.map((row) => rect(seats.centerX, row.z, seats.perRow * seats.pitch, seats.size.depth, row.y + seats.size.height)),
    rect((stage.x[0] + stage.x[1]) / 2, MUSEUM.zones.auditorium.z[0] + HALF_WALL + stage.depth / 2, stage.x[1] - stage.x[0], stage.depth, stage.height),
  ];
}

const OBSTACLES = buildObstacles();

/** Rooms and doorways a body of radius `r` may have its center in, as [minX, maxX, minZ, maxZ]. */
const areasFor = (r) => [
  ...Object.values(MUSEUM.zones).map((z) => [z.x[0] + HALF_WALL + r, z.x[1] - HALF_WALL - r, z.z[0] + HALF_WALL + r, z.z[1] - HALF_WALL - r]),
  ...[...MUSEUM.doors, ...MUSEUM.passages].map((d) => {
    const wall = MUSEUM.walls.find((w) => w.id === d.wall);
    const across = [wall.at - HALF_WALL - r * 1.5, wall.at + HALF_WALL + r * 1.5];
    const along = [d.center - d.width / 2 + r, d.center + d.width / 2 - r];
    return wall.axis === 'z' ? [...across, ...along] : [...along, ...across];
  }),
];
const AREAS = areasFor(R);

const inside = (areas, x, z) => areas.some(([x0, x1, z0, z1]) => x >= x0 && x <= x1 && z >= z0 && z <= z1);
const inRooms = (x, z) => inside(AREAS, x, z);

const within = (o, x, z, margin) => {
  const dx = x - o.x;
  const dz = z - o.z;
  return Math.abs(dx * o.cos - dz * o.sin) < o.hw + margin && Math.abs(dx * o.sin + dz * o.cos) < o.hd + margin;
};

/** Room for the robot to stand at (x, z)? */
export const isFree = (x, z) => inRooms(x, z) && !OBSTACLES.some((o) => within(o, x, z, R));

/** A test for open floor where a body of radius `r` can walk. */
export function openFloor(r) {
  const areas = areasFor(r);
  return (x, z) => inside(areas, x, z) && !OBSTACLES.some((o) => within(o, x, z, r));
}

/** Straight flight between two points without crossing a wall (furniture is flown over). */
export function clearFlight(ax, az, bx, bz) {
  const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / STEP));
  for (let i = 1; i <= n; i += 1) {
    if (!inRooms(ax + ((bx - ax) * i) / n, az + ((bz - az) * i) / n)) return false;
  }
  return true;
}

/** Height of the surface under the robot: floor, cinema platform or the furniture it flies over. */
export function surfaceUnder(x, z) {
  const floor = floorHeightAt(x, z);
  let top = floor;
  OBSTACLES.forEach((o) => {
    if (o.top > top && within(o, x, z, R * 0.6)) top = o.top;
  });
  return { floor, top };
}
