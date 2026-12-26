'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CROSSING } from '@/config/crossing.config';
import { RobotBody } from '@/scene/robot/RobotBody';
import { createActor, updatePose } from '@/scene/robot/robotPoses';
import { crossing } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { ROBOT } from '@/config/robot.config';
import { useAllStars } from '@/store/useStarStore';
import { twistAt } from '@/portfolio2d/components/voyage/crossing/lane';
import { GuideCarpet } from '@/portfolio2d/components/voyage/guide/GuideCarpet';
import { createGuideMaterials } from '@/portfolio2d/components/voyage/guide/guideMaterials';
import { flies, guideGoal } from '@/portfolio2d/components/voyage/guide/guideWay';

const { guide: G, carpet: C, portal } = CROSSING;
const { damp } = THREE.MathUtils;
const goal = new THREE.Vector3();
const START = { x: 0, y: 0, z: 0, vx: 0, vz: 0, yaw: 0, turn: 0 };

/** Zelli, the museum's robot, walks ahead of you between two worlds, or takes its carpet. Stop, and it turns round and calls you. */
export function Guide() {
  const root = useRef(null);
  const parts = useRef({});
  const kit = useMemo(() => createGuideMaterials(), []);
  const own = useRef({ actor: createActor(), body: { ...START }, from: -1, standing: 1, size: 0 });
  const eyes = useRef(null);
  const golden = useAllStars();
  useEffect(() => void kit.mats.felt.color.set(golden ? ROBOT.colors.feltGold : ROBOT.colors.felt), [kit, golden]);
  useEffect(() => {
    eyes.current = kit.face;
    return () => kit.dispose();
  }, [kit]);

  useEffect(() => {
    root.current.traverse((node) => {
      if (node.isMesh) Object.assign(node, { renderOrder: 10, frustumCulled: false });
    });
  }, []);

  useFrame(({ camera, clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const o = own.current;
    const f = o.body;
    o.size = guideGoal(goal);
    root.current.visible = o.size > 0.01;
    if (!root.current.visible) return;

    if (o.from !== crossing.from) {
      o.from = crossing.from;
      Object.assign(f, START, { x: goal.x, y: goal.y, z: goal.z });
    }
    const before = { x: f.x, z: f.z, yaw: f.yaw };
    f.x = damp(f.x, goal.x, G.damp, dt);
    f.y = damp(f.y, goal.y, G.damp, dt);
    f.z = damp(f.z, goal.z, G.damp * 1.6, dt);
    f.vx = (f.x - before.x) / Math.max(dt, 1e-3);
    f.vz = (f.z - before.z) / Math.max(dt, 1e-3);

    const walking = Math.abs(f.vz) > 1.2;
    o.standing = walking ? 0 : o.standing + dt;
    const waiting = o.standing > G.still;
    f.yaw = damp(f.yaw, waiting ? 0 : G.turned, 5, dt);
    f.turn = (f.yaw - before.yaw) / Math.max(dt, 1e-3);

    const time = clock.elapsedTime;
    updatePose(o.actor, f, parts.current, { mood: waiting ? 'beckon' : 'happy', eye: camera.position, time, now: 0, talkUntil: 0, still: false, dt });
    const face = eyes.current;
    face.uTime.value = time;
    face.uBlink.value = o.actor.blink;
    face.uHappy.value = o.actor.happy;

    root.current.position.set(f.x, f.y + (flies(crossing.from) ? Math.sin(time * C.bobSpeed) * C.bob : 0), f.z);
    root.current.rotation.set(0, f.yaw, 0);
    root.current.rotation.z = twistAt(crossing.from, Math.min(crossing.done + G.ahead, portal));
    root.current.scale.setScalar(o.size * (crossing.upright ? G.uprightScale : G.scale));
  });

  return (
    <>
      <hemisphereLight args={['#fff6e6', '#3a4a8a', 1.5]} />
      <directionalLight position={[3, 6, 7]} intensity={2.4} color="#fff1dc" />
      <group ref={root} rotation-order="ZYX" visible={false}>
        <RobotBody parts={parts} mats={kit.mats} />
      </group>
      <GuideCarpet rider={root} golden={golden} />
    </>
  );
}
