'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { getSeat } from '@/scene/interactions/seatRegistry';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore, visitorState } from '@/store/useVisitorStore';

/** Clip for the current visitor state (names mapped in visitor.config avatar.clips). */
function clipFor(state, moving) {
  const c = VISITOR_CONFIG.avatar.clips;
  if (state === 'TRANSITIONING') return useVisitorStore.getState().seatStage === 'sitting' ? c.sitDown : c.standUp;
  if (state === 'SEATED' || state === 'CINEMA_MODE') return c.sitIdle;
  return moving ? c.walk : c.idle;
}

function AvatarModel({ path, bodyRef }) {
  const { scene, animations } = useGLTF(path);
  const root = useRef(null);
  const model = useMemo(() => scene.clone(true), [scene]);
  const mixer = useMemo(() => new THREE.AnimationMixer(model), [model]);
  const current = useRef(null);

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(model);
    model.scale.setScalar(VISITOR_CONFIG.avatar.height / Math.max(0.01, box.max.y - box.min.y));
    model.traverse((o) => o.isMesh && (o.castShadow = true));
    return () => mixer.stopAllAction();
  }, [model, mixer]);

  useFrame((_, delta) => {
    const body = bodyRef.current;
    if (!body || !root.current) return;
    const v = useVisitorStore.getState();
    const seat = getSeat(v.seatId);
    const state = visitorState(useGameStore.getState().phase, v.seatStage, seat?.context);
    const vel = body.linvel();
    const p = body.translation();
    if (seat && state !== 'EXPLORING') root.current.position.set(seat.point[0], 0, seat.point[2]);
    else root.current.position.set(p.x, p.y - PLAYER_CONFIG.standingBodyY, p.z);
    if (Math.hypot(vel.x, vel.z) > 0.2) root.current.rotation.y = Math.atan2(vel.x, vel.z);
    else if (seat) root.current.rotation.y = seat.facingYaw - Math.PI;
    const name = clipFor(state, Math.hypot(vel.x, vel.z) > 0.2);
    if (current.current?.name !== name) {
      const clip = THREE.AnimationClip.findByName(animations, name);
      const next = clip ? mixer.clipAction(clip) : null;
      current.current?.action?.fadeOut(0.25);
      next?.reset().fadeIn(0.25).play();
      current.current = { name, action: next };
    }
    mixer.update(delta);
  });

  return <group ref={root}><primitive object={model} /></group>;
}

/**
 * Optional embodied avatar (V). The rig reads the same physics body and
 * visitor state as the first-person camera, so a rigged .glb (clips idle,
 * walk, sit_down, sit_idle, stand_up) drops in without controller changes.
 * With no avatar.modelPath configured it renders nothing.
 */
export function AvatarRig({ bodyRef }) {
  const show = useVisitorStore((s) => s.showAvatar);
  const path = VISITOR_CONFIG.avatar.modelPath;
  if (!show || !path) return null;
  return <AvatarModel path={path} bodyRef={bodyRef} />;
}
