import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { stageState } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { groupTransform, smooth } from '@/portfolio2d/components/background/InteractiveBackground/swarmMath';

const { stage, sections } = PORTFOLIO2D_CONFIG;
const ORDER = sections.map((s) => s.formation);
const F = stage.formations;

function place(w, name, i, tr, time, out, quat) {
  const f = w.formations[name];
  out.fromArray(f.pos, i * 3);
  quat.fromArray(f.quat, i * 4);
  if (name === 'floor') out.y += Math.sin(out.x * 0.55 + time * F.floor.speed) * Math.cos(out.z * 0.6 + time * F.floor.speed * 0.7) * F.floor.wave;
  out.multiplyScalar(tr.scale).applyQuaternion(tr.quat).add(tr.offset);
  quat.premultiply(tr.quat);
}

/** One frame of the swarm: blend formations, pointer push, velocity spin, colors. */
export function stepSwarm(w, { meshes, dt, time, viewport, narrow, velocity }) {
  const target = Math.max(0, Math.min(ORDER.length - 1, stageState.morph));
  w.morph += (target - w.morph) * (1 - Math.exp(-dt * 5));
  const k = Math.floor(w.morph);
  const t = w.morph - k;
  const nameA = ORDER[k];
  const nameB = ORDER[Math.min(k + 1, ORDER.length - 1)];
  const ptr = stageState.pointer;
  groupTransform(nameA, F[nameA], time, ptr, narrow, w.ta);
  groupTransform(nameB, F[nameB], time, ptr, narrow, w.tb);

  w.spin += velocity * stage.spin.velocityK;
  const px = ptr.x * viewport.width * 0.5;
  const py = ptr.y * viewport.height * 0.5;
  const { radius, push, damp } = stage.pointer;
  const pd = 1 - Math.exp(-dt * damp);
  const cd = 1 - Math.exp(-dt * 4);
  const hl = stageState.highlight ? w.hl.set(stageState.highlight) : null;
  const hla = hl ? [hl.r * 1.15, hl.g * 1.15, hl.b * 1.15] : null;
  const size = narrow ? 0.85 : 1;
  const st = stage.morph.staggerPerTile;

  for (let i = 0; i < w.n; i += 1) {
    place(w, nameA, i, w.ta, time, w.pa, w.qa);
    if (t > 0.0001) {
      place(w, nameB, i, w.tb, time, w.pb, w.qb);
      const ti = smooth(Math.min(1, Math.max(0, (t - st * w.stagger[i]) / (1 - st))));
      w.pa.lerp(w.pb, ti);
      w.qa.slerp(w.qb, ti);
    }
    // Pointer: tiles part and lift around the cursor.
    const dx = w.pa.x - px;
    const dy = w.pa.y - py;
    const d = Math.hypot(dx, dy) + 1e-4;
    const f = ptr.active ? Math.max(0, 1 - d / radius) ** 2 : 0;
    const j = i * 3;
    w.push[j] += ((dx / d) * f * push * 0.45 - w.push[j]) * pd;
    w.push[j + 1] += ((dy / d) * f * push * 0.45 - w.push[j + 1]) * pd;
    w.push[j + 2] += (f * push - w.push[j + 2]) * pd;
    w.pa.x += w.push[j];
    w.pa.y += w.push[j + 1];
    w.pa.z += w.push[j + 2];
    w.qa.multiply(w.qs.setFromAxisAngle(w.axis[i], w.spin * (0.4 + w.stagger[i]) + f * 1.2));

    w.s.setScalar(size);
    w.m.compose(w.pa, w.qa, w.s);
    const mesh = meshes[w.isStar[i]];
    mesh.setMatrixAt(w.slot[i], w.m);

    // Glaze color: mood palette, or flash toward the highlight accent.
    const lit = hl && w.stagger[i] > 0.45 ? 1 : 0;
    for (let c = 0; c < 3; c += 1) {
      const goal = lit ? hla[c] : w.base[j + c];
      w.color[j + c] += (goal - w.color[j + c]) * cd;
    }
    mesh.instanceColor.array.set([w.color[j], w.color[j + 1], w.color[j + 2]], w.slot[i] * 3);
  }
  for (const mesh of meshes) {
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
  }
}
