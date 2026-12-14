'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { damp, useLabMaterial } from '@/portfolio2d/components/model3d/useLabMaterial';
import styles from '@/portfolio2d/components/model3d/LabCanvas.module.css';

const { coreLayers, explodeDamp, modelColors: C } = PORTFOLIO2D_CONFIG.lab;
const GAP = 0.42;
const SPREAD = 0.48;

/**
 * "Engineering core": my stack as a server-like column of slabs with LED
 * strips. Explode pulls the layers apart and reveals the glowing spine;
 * hovering a layer names the tech it stands for.
 */
export function EngineeringCore({ color, finish, wireframe, explode }) {
  const slabs = useRef([]);
  const spine = useRef(null);
  const [hover, setHover] = useState(null);
  const shell = useLabMaterial({ color, base: C.coreShell, finish, wireframe });
  const led = useLabMaterial({ color: null, base: C.ledGreen, finish: 'glaze', wireframe, emissive: C.ledGreenGlow });
  const ledHot = useLabMaterial({ color: null, base: C.ledRed, finish: 'glaze', wireframe, emissive: C.ledRedGlow });
  const core = useLabMaterial({ color: null, base: C.coreSpine, finish: 'glaze', wireframe, emissive: C.coreSpineGlow });
  const mid = (coreLayers.length - 1) / 2;

  useFrame((_, delta) => {
    slabs.current.forEach((s, i) => {
      if (!s) return;
      const target = (i - mid) * (GAP + explode * SPREAD);
      s.position.y = damp(s.position.y, target, explodeDamp, delta);
      s.rotation.y = damp(s.rotation.y, explode * (i - mid) * 0.18, explodeDamp, delta);
    });
    if (spine.current) spine.current.scale.y = damp(spine.current.scale.y, 0.4 + explode * 1.6, explodeDamp, delta);
  });

  return (
    <group position={[0, 1.1, 0]}>
      <mesh ref={spine} material={core}>
        <cylinderGeometry args={[0.16, 0.16, 2.4, 24]} />
      </mesh>
      {coreLayers.map((layer, i) => (
        <group key={layer.label} ref={(el) => (slabs.current[i] = el)} position={[0, (i - mid) * GAP, 0]}>
          <RoundedBox
            args={[2.3, 0.32, 1.5]}
            radius={0.06}
            smoothness={3}
            material={shell}
            castShadow
            onPointerOver={(e) => { e.stopPropagation(); setHover(i); }}
            onPointerOut={() => setHover((h) => (h === i ? null : h))}
          />
          <mesh position={[0, 0, 0.76]} material={hover === i ? ledHot : led}>
            <boxGeometry args={[1.7, 0.05, 0.02]} />
          </mesh>
          {hover === i && (
            <Html position={[1.35, 0, 0]} className={styles.tag} zIndexRange={[20, 0]}>
              <strong>{layer.label}</strong>
              <span>{layer.detail}</span>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}
