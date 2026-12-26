/**
 * Where the flying carpet is, written every frame by carpetRide.js and read by everything that travels
 * with it (cloth, shadow, dust, Zelli, the music). Never React state.
 * `ridden` = the visitor sits on it, `shown` = 1 here .. 0 folded away, `wave` = how strongly it ripples, `s` = meters flown.
 */
export const carpetPose = { x: 0, y: 0, z: 0, yaw: 0, climb: 0, bank: 0, floor: 0, speed: 0, s: 0, wave: 0, shown: 1, ridden: false };

/** A place on the carpet, [right, up, forward], in the world. Writes into `out` (an array). */
export function onCarpet([right, up, forward], out) {
  const { x, y, z, yaw } = carpetPose;
  const sin = Math.sin(yaw);
  const cos = Math.cos(yaw);
  out[0] = x + forward * sin - right * cos;
  out[1] = y + up;
  out[2] = z + forward * cos + right * sin;
  return out;
}
