import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { stageGate } from '@/lib/landscape';
import { emitVisitorEvent } from '@/lib/visitorEvents';

const { pitch: FROM, holdSeconds, riseSeconds } = PLAYER_CONFIG.arrival;

export const createArrival = () => ({ active: false, time: 0, written: 0 });

/** Behind the loading page: the visitor is already looking down at the mosaic. */
export function startArrival(arrival, look) {
  look.pitch.current = FROM;
  look.targetPitch.current = FROM;
  Object.assign(arrival, { active: true, time: 0, written: FROM });
}

/** The doors open on the floor, then the gaze rises. Looking around yourself ends it at once. */
export function updateArrival(arrival, look, delta) {
  if (!arrival.active || stageGate.rotate || stageGate.focus) return;
  if (look.targetPitch.current !== arrival.written) {
    arrival.active = false;
    return;
  }
  if (arrival.time === 0) emitVisitorEvent('arrive');
  arrival.time += delta;
  const t = THREE.MathUtils.smootherstep(arrival.time, holdSeconds, holdSeconds + riseSeconds);
  arrival.written = THREE.MathUtils.lerp(FROM, PLAYER_CONFIG.initialPitch, t);
  look.targetPitch.current = arrival.written;
  arrival.active = t < 1;
}
