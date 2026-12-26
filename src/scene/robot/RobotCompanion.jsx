'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ROBOT } from '@/config/robot.config';
import { registerExhibitMesh, unregisterExhibitMesh } from '@/hooks/useFocusRaycast';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { carpetPose } from '@/lib/carpet/carpetPose';
import { robotPose } from '@/lib/robot/robotPose';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useGameStore } from '@/store/useGameStore';
import { usePhotoStore } from '@/store/usePhotoStore';
import { robotMood, useRobotStore } from '@/store/useRobotStore';
import { useAllStars } from '@/store/useStarStore';
import { RobotBody } from './RobotBody';
import { createGuideWalk, updateGuideWalk } from './guideWalk';
import { GuideTrail } from './GuideTrail';
import { createFollower, updateFollower } from './robotFollow';
import { createRobotMaterials } from './robotMaterials';
import { createPilot, steerCarpet } from './robotPilot';
import { RobotPaper } from './RobotPaper';
import { createActor, updatePose } from './robotPoses';
import { RobotShadow } from './RobotShadow';

const _dir = new THREE.Vector3();
const _head = new THREE.Vector3();

/** Publishes the head position for the dialog camera, mini-map and speech bubble. */
function publish(f, camera, size) {
  const headY = f.y + ROBOT.body.head.y * ROBOT.scale;
  Object.assign(robotPose, { x: f.x, z: f.z, headY, yaw: f.yaw, ready: true });
  const { fez, face } = ROBOT.bubble.at;
  _head.set(f.x, headY + fez, f.z).applyMatrix4(camera.matrixWorldInverse);
  robotPose.screen.face = (face * camera.projectionMatrix.elements[5] * size.height) / 2 / Math.max(0.1, -_head.z);
  _head.applyMatrix4(camera.projectionMatrix);
  robotPose.screen.visible = _head.z < 1 && Math.abs(_head.x) < 1 && Math.abs(_head.y) < 1;
  robotPose.screen.x = ((_head.x + 1) / 2) * size.width;
  robotPose.screen.y = ((1 - _head.y) / 2) * size.height;
}

/**
 * Zelli, the robot that keeps the visitor company in every room. This component
 * only wires things up: robotFollow.js moves it, guideWalk.js leads the visitor
 * somewhere, robotPilot.js steers the carpet, robotPoses.js acts, the store says what mood it is in.
 */
export function RobotCompanion() {
  const get = useThree((s) => s.get);
  const root = useRef(null);
  const ground = useRef(null);
  const hit = useRef(null);
  const parts = useRef({});
  const follower = useRef(null);
  const actor = useRef(null);
  const walk = useRef(null);
  const pilot = useRef(null);
  const reduced = useReducedMotionRef();
  const look = useMemo(() => createRobotMaterials(), []);
  const lookRef = useRef(look);
  const golden = useAllStars();
  useEffect(() => void look.mats.felt.color.set(golden ? ROBOT.colors.feltGold : ROBOT.colors.felt), [look, golden]);
  useEffect(() => () => look.dispose(), [look]);

  useLayoutEffect(() => {
    const mesh = hit.current;
    get().camera.layers.enable(ROBOT.layer);
    [root.current, ground.current].forEach((g) => g.traverse((o) => o !== mesh && o.layers.set(ROBOT.layer)));
    registerExhibitMesh(ROBOT.id, mesh, { distance: 3.2 });
    return () => {
      unregisterExhibitMesh(ROBOT.id, mesh);
      robotPose.ready = false;
    };
  }, [get]);

  useFrame(({ camera, clock, size }, delta) => {
    const { phase, sceneReady } = useGameStore.getState();
    root.current.visible = ground.current.visible = sceneReady;
    if (!sceneReady) return;
    const dt = Math.min(delta, 0.05);
    const f = (follower.current ??= createFollower());
    const a = (actor.current ??= createActor());
    const store = useRobotStore.getState();
    const now = performance.now();
    camera.getWorldDirection(_dir);
    const visitor = { x: camera.position.x, z: camera.position.z, yaw: Math.atan2(-_dir.x, -_dir.z) };
    const lead = updateGuideWalk((walk.current ??= createGuideWalk()), visitor, f, Math.min(delta, 0.25));
    robotPose.leading = Boolean(lead);
    const acted = robotMood(store, phase, now, usePhotoStore.getState().active);
    const mood = lead && acted === 'follow' ? lead.mood : acted;
    if (!carpetPose.ridden) pilot.current = null;
    if (carpetPose.ridden) steerCarpet((pilot.current ??= createPilot(f)), f, carpetPose, dt);
    else updateFollower(f, visitor, phase === 'robot', delta, lead);
    updatePose(a, f, parts.current, { mood, look: lead?.look, eye: camera.position, time: clock.elapsedTime, now, talkUntil: store.talkUntil, still: reduced.current, dt });

    root.current.position.set(f.x, f.y, f.z);
    root.current.rotation.y = f.yaw;
    root.current.scale.setScalar(Math.max(0.001, ROBOT.scale * f.presence));
    ground.current.visible = !carpetPose.ridden;
    ground.current.position.set(f.x, f.floor + ROBOT.shadow.y, f.z);
    ground.current.scale.setScalar(Math.max(0.001, f.presence * (1 + (f.y - f.floor - ROBOT.hover.height) * 0.6)));

    const { key, face } = lookRef.current;
    const { offset, color, intensity, zones, lambda } = ROBOT.light;
    key.position.set(f.x + offset[0], f.y + offset[1], f.z + offset[2]);
    const level = intensity * (zones[zoneAt(f.x, f.z)] ?? 1);
    key.level = THREE.MathUtils.damp(key.level ?? level, level, lambda, dt);
    key.color.set(color).multiplyScalar(key.level);
    face.uTime.value = reduced.current ? 0 : clock.elapsedTime;
    face.uBlink.value = a.blink;
    face.uTalk.value = a.talk;
    face.uHappy.value = a.happy;
    face.uThink.value = a.think;
    publish(f, camera, size);
  });

  return (
    <>
      <group ref={root} visible={false}>
        <RobotBody parts={parts} mats={look.mats}>
          <RobotPaper light={look.key} />
        </RobotBody>
        {/* Invisible target of the center-screen gaze. */}
        <mesh ref={hit} visible={false} position={[0, 0.48, 0]}>
          <sphereGeometry args={[0.4, 12, 8]} />
          <meshBasicMaterial />
        </mesh>
      </group>
      <RobotShadow groupRef={ground} />
      <GuideTrail />
    </>
  );
}
