import { CARPET } from '@/config/carpet.config';

const { id, rider } = CARPET;

/**
 * The carpet as a seat of the museum: the same entry as a chair of seatRegistry.js, but `point`, `facingYaw`,
 * `roll` and `exit` move with it (carpetRide.js). `exit` = the last open floor it flew over.
 */
export const carpetSeat = {
  id,
  slot: 'carpet',
  context: 'carpet',
  zone: 'atrium',
  moving: true,
  point: [0, 0, 0],
  center: [0, 0, 0],
  exit: [0, 0, 0],
  facingYaw: 0,
  roll: 0,
  glance: rider.glance,
  look: rider.look,
};
