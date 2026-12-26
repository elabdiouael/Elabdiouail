'use client';

import { useLayoutEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ROBOT } from '@/config/robot.config';
import { STARS } from '@/config/stars.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';
import { useGameStore } from '@/store/useGameStore';
import { useStarStore } from '@/store/useStarStore';

const { spin, bob, found: F, halo } = STARS;
const noRay = () => null;

/** One golden star floating in the air. Come near and it is yours. */
export function LostStar({ star, kit }) {
  const { id, place: [x, y, z], reach } = star;
  const reduced = useReducedMotionRef();
  const group = useRef(null);
  const turn = useRef({ angle: 0, gone: null });

  useLayoutEffect(() => group.current.traverse((o) => o.layers.set(ROBOT.layer)), []);

  useFrame(({ camera, clock }, delta) => {
    const g = group.current;
    const t = turn.current;
    const { found, loaded } = useStarStore.getState();
    const taken = found.includes(id);
    if (!taken) t.gone = null;
    else if (t.gone === null) t.gone = 1; // found on an earlier visit
    g.visible = loaded && (t.gone ?? 0) < 1;
    if (!g.visible) return;

    if (!taken && useGameStore.getState().phase === 'explore' && camera.position.distanceToSquared(g.position) < reach * reach && useStarStore.getState().find(id)) t.gone = 0;
    if (t.gone !== null) t.gone = Math.min(1, t.gone + delta / F.seconds);
    const k = t.gone ?? 0;
    const still = reduced.current;
    t.angle += (still ? 0 : spin + k * F.spin) * delta;
    g.rotation.y = t.angle;
    g.position.y = y + (still ? 0 : Math.sin(clock.elapsedTime * bob.speed + x) * bob.height + k * F.rise);
    g.scale.setScalar(Math.max(0.001, (1 + Math.sin(k * Math.PI) * F.grow) * (1 - k ** 4)));
  });

  return (
    <ZoneGroup at={[x, z]}>
      <group ref={group} position={[x, y, z]} visible={false}>
        <mesh geometry={kit.star} material={kit.gold} raycast={noRay} />
        <sprite material={kit.halo} scale={halo.size} raycast={noRay} />
      </group>
    </ZoneGroup>
  );
}
