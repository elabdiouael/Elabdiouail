import * as THREE from 'three';
import { VOYAGE } from '@/config/voyage.config';
import { crossing, THROUGH } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { stageState } from '@/portfolio2d/components/voyage/stageState';

const { smoothstep } = THREE.MathUtils;

function mask(material, on) {
  material.stencilWrite = on;
  material.stencilRef = THROUGH;
  material.stencilFunc = THREE.EqualStencilFunc;
}

/** What orbits a world shows where the world itself does. */
export const copyMask = (world, material) => mask(material, world.stencilWrite);

/**
 * How much of the world at `stop` shows, 0..1. The next one shows inside the last frame only, until
 * you are through; the one you left is gone by then. On upright screens it dims behind the words.
 */
export function showWorld(stop, material) {
  const { from, open, through, upright } = crossing;
  if (stop === from + 1) {
    mask(material, !through);
    return through || open > 0.5 ? 1 : 0;
  }
  mask(material, false);
  if (stop !== from || through) return 0;
  const read = upright && crossing.done < 1 ? smoothstep(stageState.read[stop] ?? 0, 0.1, 0.4) * smoothstep(1 - (stageState.read[stop] ?? 0), 0, 0.12) : 0;
  return 1 - read * VOYAGE.drift.dim;
}
