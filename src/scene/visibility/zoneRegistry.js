/** Zone key → Set of Object3D roots whose visibility the ZoneCuller drives. */
const registry = new Map();

export function registerZoneObject(zone, object) {
  if (!registry.has(zone)) registry.set(zone, new Set());
  registry.get(zone).add(object);
  return () => registry.get(zone)?.delete(object);
}

export function forEachZoneObject(fn) {
  registry.forEach((set, zone) => set.forEach((o) => fn(zone, o)));
}
