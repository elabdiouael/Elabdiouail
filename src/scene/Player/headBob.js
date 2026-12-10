import * as THREE from 'three';
import { VISITOR_CONFIG } from '@/config/visitor.config';

const { damp } = THREE.MathUtils;

/** Mutable head-motion state, one per camera rig. */
export function createHeadBob() {
  return { phase: 0, blend: 0, roll: 0, landing: 0, landingVel: 0, wasGrounded: true, breath: 0, step: 0 };
}

/**
 * Lissajous figure-8 head motion driven by real horizontal speed: vertical at
 * twice the step frequency, lateral sway at the stride frequency, strafe and
 * step roll, a spring landing settle, and idle breathing when standing still.
 * Calls onStep(intensity) at each vertical trough (foot strike).
 * Returns { x (lateral meters), y (meters), roll (radians) }.
 */
export function updateHeadBob(st, { speed, strafe, walkSpeed, grounded, fallSpeed, delta, still, onStep }) {
  const cfg = VISITOR_CONFIG.bob;
  const moving = grounded && !still ? THREE.MathUtils.clamp(speed / walkSpeed, 0, 1.5) : 0;
  st.blend = damp(st.blend, moving, 10, delta);
  if (moving > 0.05) st.phase += delta * cfg.stepFrequency * (0.7 + moving * 0.3);

  const v = Math.sin(st.phase * 2);
  // Foot strike: each time the vertical curve passes a trough (2φ = 3π/2 + 2πk).
  // Counting troughs stays exact even when a slow frame skips over one.
  const step = Math.floor((st.phase * 2 - 1.5 * Math.PI) / (2 * Math.PI));
  if (step > st.step && onStep && moving > 0.15) onStep(moving);
  st.step = step;

  const y = v * cfg.vertical * st.blend;
  const x = Math.sin(st.phase) * cfg.lateral * st.blend;

  const strafeRoll = -THREE.MathUtils.clamp(strafe / walkSpeed, -1, 1) * cfg.strafeRoll;
  const stepRoll = Math.sin(st.phase) * cfg.stepRoll * st.blend;
  st.roll = damp(st.roll, strafeRoll + stepRoll, cfg.rollLambda, delta);

  if (grounded && !st.wasGrounded && fallSpeed > 1.5) st.landingVel -= Math.min(fallSpeed, 8) * cfg.landingDip * 4;
  st.wasGrounded = grounded;
  const accel = -cfg.landingStiffness * st.landing - cfg.landingDamping * st.landingVel;
  st.landingVel += accel * delta;
  st.landing += st.landingVel * delta;

  st.breath += delta;
  const idle = 1 - Math.min(1, st.blend * 3);
  const breath = Math.sin((st.breath * Math.PI * 2) / cfg.breathing.period) * cfg.breathing.amplitude * idle;

  return { x, y: y + st.landing + breath, roll: st.roll };
}
