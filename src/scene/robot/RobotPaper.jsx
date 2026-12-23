'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ROBOT } from '@/config/robot.config';
import { useGameStore } from '@/store/useGameStore';
import { attachKeyLight } from '@/scene/materials/keyLightChunk';
import { robotMood, useRobotStore } from '@/store/useRobotStore';
import { drawLetterhead } from './letterheadTexture';

const { damp } = THREE.MathUtils;

/** Folded paper dart pointing at +z. */
function buildDart() {
  const g = new THREE.BufferGeometry();
  const nose = [0, 0, 0.15];
  const tail = [0, 0.004, -0.13];
  const keel = [0, -0.045, -0.13];
  const wing = (s) => [s * 0.1, 0.022, -0.13];
  g.setAttribute('position', new THREE.Float32BufferAttribute([...nose, ...wing(1), ...tail, ...nose, ...tail, ...wing(-1), ...nose, ...tail, ...keel].flat(), 3));
  g.computeVertexNormals();
  return g;
}

/**
 * The sheet Zelli holds out when the visitor wants to write, and the paper dart it
 * throws once a letter has really been delivered.
 */
export function RobotPaper({ light }) {
  const { size, position, tilt, canvas, flightSeconds, flightRise, flightReach } = ROBOT.paper;
  const sheet = useRef(null);
  const dart = useRef(null);
  const flight = useRef(Infinity);
  const res = useMemo(() => {
    const map = drawLetterhead(...canvas, ROBOT.colors);
    const paper = new THREE.MeshStandardMaterial({ map, roughness: 0.9, side: THREE.DoubleSide });
    const plain = new THREE.MeshStandardMaterial({ color: ROBOT.colors.paper, roughness: 0.9, side: THREE.DoubleSide });
    [paper, plain].forEach((m) => attachKeyLight(m, light));
    return {
      map,
      plane: new THREE.PlaneGeometry(...size),
      dart: buildDart(),
      paper,
      plain,
    };
  }, [canvas, size, light]);
  useEffect(() => () => Object.values(res).forEach((r) => r.dispose()), [res]);
  useEffect(() => useRobotStore.subscribe((s, prev) => {
    if (s.delivery === 'delivered' && prev.delivery !== 'delivered') flight.current = 0;
  }), []);

  useFrame((_, delta) => {
    const offering = robotMood(useRobotStore.getState(), useGameStore.getState().phase, 0, false) === 'offer';
    const s = damp(sheet.current.scale.x, offering ? 1 : 0, 9, delta);
    sheet.current.scale.setScalar(s);
    sheet.current.visible = s > 0.02;

    flight.current += Math.min(delta, 0.05) / flightSeconds;
    const k = flight.current;
    dart.current.visible = k < 1;
    if (k >= 1) return;
    // Out of the raised hand, over the visitor's shoulder and up.
    dart.current.position.set(-0.2 + 0.9 * k * k, 0.72 + flightRise * k * k, 0.3 + flightReach * k);
    dart.current.rotation.set(-0.25 - 0.6 * k, 0.25 * k, Math.sin(k * 9) * 0.25);
  });

  return (
    <>
      <mesh ref={sheet} geometry={res.plane} material={res.paper} position={position} rotation={[tilt, 0, 0]} scale={0} />
      <mesh ref={dart} geometry={res.dart} material={res.plain} visible={false} />
    </>
  );
}
