'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useMoodStore } from '@/store/useMoodStore';
import { stageState } from '@/portfolio2d/components/background/InteractiveBackground/stageState';

const { stage } = PORTFOLIO2D_CONFIG;

/** Procedural studio reflections, a warm key light and a glint light that follows the cursor. */
export function StageLights() {
  const get = useThree((s) => s.get);
  const mood = useMoodStore((s) => s.mood);
  const glint = useRef(null);
  const key = useRef(null);

  useEffect(() => {
    const { gl, scene } = get();
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    return () => {
      scene.environment = null;
      target.dispose();
      room.dispose?.();
      pmrem.dispose();
    };
  }, [get]);

  useFrame((state, delta) => {
    const k = 1 - Math.exp(-Math.min(delta, 0.05) * 3);
    const scene = state.scene;
    scene.environmentIntensity += (stage.envIntensity[mood] - scene.environmentIntensity) * k;
    key.current.intensity += (stage.keyLight[mood] - key.current.intensity) * k;
    const p = stageState.pointer;
    glint.current.position.lerp({ x: p.x * state.viewport.width * 0.5, y: p.y * state.viewport.height * 0.5, z: 2.6 }, k * 2);
    glint.current.intensity += ((p.active ? stage.pointerLight.intensity[mood] : 0) - glint.current.intensity) * k;
  });

  return (
    <>
      <directionalLight ref={key} position={[4, 6, 8]} color="#fff1dc" intensity={2} />
      <pointLight ref={glint} color={stage.pointerLight.color} intensity={0} distance={7} decay={1.6} />
    </>
  );
}
