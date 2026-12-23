import * as THREE from 'three';
import { DETAILS } from '@/config/details.config';
import { SPOUT_TIP } from './teaGeometry';

const { pot: P, pour, glass: G, glasses, tray } = DETAILS.tea;
const { smoothstep, lerp } = THREE.MathUtils;
const END = pour.delay + pour.lift + pour.flow + pour.back;

/** Pot position that puts the tilted spout right above the first glass. */
const [tx, ty] = SPOUT_TIP;
const tipX = tx * Math.cos(pour.tilt) + ty * Math.sin(pour.tilt);
const tipY = ty * Math.cos(pour.tilt) - tx * Math.sin(pour.tilt);
const POUR_X = glasses[0][0] - tipX;

/** Clock of one serving: `time` runs from 0 to the end, or is null at rest. */
export const createPouring = () => ({ time: null, level: G.empty });

/** Moves the pot, the thread of tea and the level in the glass. All in the tray's space. */
export function updatePouring(state, { pot, stream, tea }, delta) {
  if (state.time !== null) {
    state.time += delta;
    if (state.time > END) state.time = null;
  }
  const t = state.time ?? 0;
  const flowAt = pour.delay + pour.lift;
  const backAt = flowAt + pour.flow;
  const up = smoothstep(t, pour.delay, flowAt) * (1 - smoothstep(t, backAt, END));
  const lean = smoothstep(t, pour.delay + pour.lift * 0.45, flowAt) * (1 - smoothstep(t, backAt - 0.25, backAt + 0.35));
  pot.position.set(lerp(P.x, POUR_X, up), tray.height + pour.height * up, 0);
  pot.rotation.z = -pour.tilt * lean;

  const flowing = state.time !== null && t > flowAt - 0.1 && t < backAt - 0.15;
  stream.visible = flowing;
  if (flowing) {
    state.level = lerp(G.empty, G.full, smoothstep(t, flowAt, backAt - 0.15));
    const bottom = tray.height + G.height * state.level;
    const top = tray.height + pour.height + tipY;
    // Falls into the glass at first, and thins to nothing at the end.
    const fall = Math.min(1, (t - flowAt + 0.1) / 0.18);
    stream.position.set(glasses[0][0], lerp(top, bottom, fall), 0);
    stream.scale.set(1, Math.max(0.001, (top - bottom) * fall), 1);
  }
  tea.scale.y = G.height * state.level;
}
