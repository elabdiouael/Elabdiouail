import * as THREE from 'three';
import { CARPET } from '@/config/carpet.config';

const { points, speed, slowest, gather, turnRate } = CARPET.flight;
/** Meters between two entries of the speed table. */
const STEP = 0.1;

const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...(p.place ?? p))), true, 'centripetal');
curve.arcLengthDivisions = 1200;

/** Length of the whole flight in meters. */
export const FLIGHT_LENGTH = curve.getLength();

const tangent = new THREE.Vector3();
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const share = (s) => THREE.MathUtils.clamp(s / FLIGHT_LENGTH, 0, 1) % 1;

/** Heading and climb of the carpet `s` meters into the flight. Writes its place into `out`. */
export function flightAt(s, out) {
  curve.getPointAt(share(s), out);
  curve.getTangentAt(share(s), tangent);
  return { yaw: Math.atan2(tangent.x, tangent.z), climb: Math.atan2(tangent.y, Math.hypot(tangent.x, tangent.z)) };
}

/** Speeds along the way: as fast as the turn allows, reached and left without a jolt. */
function planSpeeds() {
  const place = new THREE.Vector3();
  const headings = Array.from({ length: Math.ceil(FLIGHT_LENGTH / STEP) + 1 }, (_, i) => flightAt(i * STEP, place).yaw);
  const speeds = headings.map((yaw, i) => {
    const turn = Math.abs(wrap((headings[i + 1] ?? yaw) - yaw)) / STEP;
    return Math.min(speed, turnRate / Math.max(turn, 1e-3));
  });
  speeds[0] = speeds[speeds.length - 1] = slowest;
  const reach = (from) => Math.sqrt(from * from + 2 * gather * STEP);
  for (let i = 1; i < speeds.length; i += 1) speeds[i] = Math.min(speeds[i], reach(speeds[i - 1]));
  for (let i = speeds.length - 2; i >= 0; i -= 1) speeds[i] = Math.min(speeds[i], reach(speeds[i + 1]));
  return speeds;
}

const speeds = planSpeeds();

/** Meters per second `s` meters into the flight. */
export const speedAt = (s) => speeds[Math.min(speeds.length - 1, Math.max(0, Math.round(s / STEP)))];

/** Meters into the flight of every place where it halts for a visitor who wants less motion. */
export const HALTS = points.flatMap((p, i) => {
  if (!p.halt) return [];
  const lengths = curve.getLengths();
  return [lengths[Math.round((i / points.length) * (lengths.length - 1))]];
});
