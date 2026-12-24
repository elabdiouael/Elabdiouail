import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { resolveCapsule } from './collisionWorld';

const { gravity, collision } = PLAYER_CONFIG;

/** The visitor's body: a capsule with a speed. `step(delta)` falls, walks and bumps into things. */
export function createVisitorBody(spawn) {
  const position = new THREE.Vector3(...spawn);
  const velocity = new THREE.Vector3();
  return {
    /** Live vectors: read them, never keep or change them. */
    translation: () => position,
    linvel: () => velocity,
    setTranslation: ({ x, y, z }) => position.set(x, y, z),
    setLinvel: ({ x, y, z }) => velocity.set(x, y, z),
    step(delta) {
      const time = Math.min(delta, collision.maxFrame);
      const steps = Math.max(1, Math.ceil(time / collision.maxStep));
      const dt = time / steps;
      for (let i = 0; i < steps; i += 1) {
        velocity.y += gravity * dt;
        position.addScaledVector(velocity, dt);
        resolveCapsule(position, velocity);
      }
    },
  };
}
