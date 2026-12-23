/** Rooms waiting for a fresh reflection capture (filled by lighting changes, drained by ZoneReflectionProbes). */
export const probeQueue = [];

export function requestProbeRefresh(zones) {
  probeQueue.length = 0;
  probeQueue.push(...zones);
}
