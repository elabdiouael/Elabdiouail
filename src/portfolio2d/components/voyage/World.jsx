'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FEEL } from '@/config/feel.config';
import { VOYAGE } from '@/config/voyage.config';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { bodyPlace } from '@/portfolio2d/components/voyage/path';
import { crossing } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { showWorld } from '@/portfolio2d/components/voyage/crossing/showWorld';
import { ShardRing } from '@/portfolio2d/components/voyage/ShardRing';
import { touchBall } from '@/portfolio2d/components/voyage/touch';
import { useWorldMaterial } from '@/portfolio2d/components/voyage/useWorldMaterial';

const { touch, chaosDamp, drift } = VOYAGE;
const { aim } = FEEL.tilt;
const { damp } = THREE.MathUtils;
const spot = new THREE.Vector3();
const matrix = new THREE.Matrix4();
const color = new THREE.Color();

/**
 * One planet of the voyage. It turns, lights up under the pointer, answers a click with a ring,
 * leans toward a demo's colour and breaks apart when someone presses the button.
 */
export function World({ body, stop, sun, geometry, shardCount, still }) {
  const mesh = useRef(null);
  const material = useWorldMaterial(body, sun);
  const own = useRef({ clicks: 0, chaos: 0 });
  const axis = useMemo(() => new THREE.Vector3(0.25, 1, 0.08).normalize(), []);

  useFrame(({ camera, clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const here = showWorld(stop, mesh.current.material);
    mesh.current.visible = here > 0;
    if (!here) return;
    const u = mesh.current.material.uniforms;
    const o = own.current;
    const [x, y, z, r] = bodyPlace(body, stop, crossing.upright);
    o.chaos = damp(o.chaos, still ? 0 : stageState.chaos, chaosDamp, dt);
    u.uCenter.value.set(x, y, z);
    u.uRadius.value = r * (1 - 0.42 * o.chaos);
    u.uChaos.value = o.chaos;
    u.uFade.value = here;
    u.uTime.value = still ? 0 : clock.elapsedTime;
    u.uTurn.value.setFromMatrix4(matrix.makeRotationAxis(axis, still ? 0 : -clock.elapsedTime * body.spin - ((stageState.read[stop] ?? 0) * drift.turn - stageState.spin.angle) * (body.spin ? 1 : 0)));
    color.set(stageState.tint.color);
    u.uTint.value.lerp(color, 1 - Math.exp(-3 * dt));
    u.uTintAmount.value = damp(u.uTintAmount.value, stageState.tint.amount, 3, dt);

    // The pointer's place on the ball, in the ball's own turn; without one, the light goes where the phone leans.
    const { pointer: p, tilt } = stageState;
    const leaning = !p.active && tilt.active;
    const under = p.active ? touchBall(p, camera, u.uCenter.value, r, spot) : leaning && spot.set(tilt.x * aim, tilt.y * aim, 1).normalize();
    u.uTouch.value.w = damp(u.uTouch.value.w, under ? 1 : 0, touch.damp, dt);
    if (under) {
      under.applyMatrix3(u.uTurn.value);
      u.uTouch.value.set(under.x, under.y, under.z, u.uTouch.value.w);
    }
    const { shock } = stageState;
    if (o.clicks !== shock.count) {
      o.clicks = shock.count;
      const at = touchBall(shock, camera, u.uCenter.value, r, spot);
      if (at) u.uWave.value.set(...at.applyMatrix3(u.uTurn.value).toArray(), 0.001);
    }
    if (u.uWave.value.w > 0) u.uWave.value.w = u.uWave.value.w > touch.waveSeconds ? 0 : u.uWave.value.w + dt * touch.waveSpeed;

    // The eye looks at the visitor, at the pointer, or where the phone leans.
    const look = p.active ? p : tilt;
    spot.set(camera.position.x - x + look.x * r * 2.2, camera.position.y - y + look.y * r * 2.2, camera.position.z - z).normalize();
    u.uGaze.value.lerp(spot, 1 - Math.exp(-4 * dt)).normalize();
    stageState.ready = true;
  });

  return (
    <>
      <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} renderOrder={-stop * 4} visible={false} />
      {body.ring && <ShardRing body={body} stop={stop} sun={sun} count={shardCount} world={material} still={still} />}
    </>
  );
}
