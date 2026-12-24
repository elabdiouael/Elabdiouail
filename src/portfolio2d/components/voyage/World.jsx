'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { VOYAGE } from '@/config/voyage.config';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { bodyPlace } from '@/portfolio2d/components/voyage/path';
import { TileRing } from '@/portfolio2d/components/voyage/TileRing';
import { touchBall } from '@/portfolio2d/components/voyage/touch';
import { useWorldMaterial } from '@/portfolio2d/components/voyage/useWorldMaterial';

const { touch, chaosDamp } = VOYAGE;
const { damp } = THREE.MathUtils;
const spot = new THREE.Vector3();
const matrix = new THREE.Matrix4();
const color = new THREE.Color();

/** 1 at its own stop, 0 by the next one: a world is only drawn on the way to it and away from it. */
const presence = (stop, m) => THREE.MathUtils.smoothstep(1 - Math.abs(m - stop), 0.02, 0.4);

/**
 * One planet of the voyage. It turns, lights up under the pointer, answers a click with a ring,
 * leans toward a demo's colour and breaks apart when someone presses the button.
 */
export function World({ body, stop, sun, geometry, tileCount, still }) {
  const mesh = useRef(null);
  const material = useWorldMaterial(body, sun);
  const own = useRef({ clicks: 0, chaos: 0 });
  const axis = useMemo(() => new THREE.Vector3(0.25, 1, 0.08).normalize(), []);

  useFrame(({ camera, clock, size }, delta) => {
    const dt = Math.min(delta, 0.05);
    const here = presence(stop, stageState.morph);
    mesh.current.visible = here > 0;
    if (!here) return;
    const u = mesh.current.material.uniforms;
    const o = own.current;
    const [x, y, z, r] = bodyPlace(body, stop, size.width < size.height);
    o.chaos = damp(o.chaos, still ? 0 : stageState.chaos, chaosDamp, dt);
    u.uCenter.value.set(x, y, z);
    u.uRadius.value = r * (1 - 0.42 * o.chaos);
    u.uChaos.value = o.chaos;
    u.uFade.value = here;
    u.uTime.value = still ? 0 : clock.elapsedTime;
    u.uTurn.value.setFromMatrix4(matrix.makeRotationAxis(axis, still ? 0 : -clock.elapsedTime * body.spin * (1 + o.chaos)));
    color.set(stageState.tint.color);
    u.uTint.value.lerp(color, 1 - Math.exp(-3 * dt));
    u.uTintAmount.value = damp(u.uTintAmount.value, stageState.tint.amount, 3, dt);

    // The pointer's place on the ball, in the ball's own turn.
    const p = stageState.pointer;
    const under = p.active ? touchBall(p, camera, u.uCenter.value, r, spot) : null;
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

    // The eye looks at the visitor, or at the pointer.
    spot.set(camera.position.x - x + (p.active ? p.x * r * 2.2 : 0), camera.position.y - y + (p.active ? p.y * r * 2.2 : 0), camera.position.z - z).normalize();
    u.uGaze.value.lerp(spot, 1 - Math.exp(-4 * dt)).normalize();
    stageState.ready = true;
  });

  return (
    <>
      <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} renderOrder={stop * 2} visible={false} />
      {body.ring && <TileRing body={body} stop={stop} sun={sun} count={tileCount} world={material} still={still} />}
    </>
  );
}
