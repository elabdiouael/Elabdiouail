'use client';

import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { bakeTag } from '@/baking/bakeRegistry';
import { SCENE_CONFIG } from '@/config/scene.config';
import { WorldBox } from '@/scene/architecture/WorldBox';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

const ACCENT = bakeTag('architecture_accents');

/**
 * Desk / monolith / plinth body that never reads as a pasted box: recessed charcoal
 * shadow-gap toe-kick with a concealed 2700K LED strip, the body (children = its
 * material), and a chamfered cap overhanging by a few millimeters.
 * Local origin = floor center; total height = `h`.
 */
export function GroundedMonolith({ w, h, d, capFinish = 'oak', capColor, cap = true, name, children }) {
  const g = SCENE_CONFIG.grounding;
  const capH = cap ? g.capHeight : 0;
  const bodyH = h - g.toeHeight - capH;
  const toeW = w - g.toeInset * 2;
  const toeD = d - g.toeInset * 2;
  const led = useMemo(() => new THREE.Color(g.ledColor).multiplyScalar(g.ledIntensity), [g.ledColor, g.ledIntensity]);

  return (
    <group>
      <mesh position={[0, g.toeHeight / 2, 0]} receiveShadow>
        <boxGeometry args={[toeW, g.toeHeight, toeD]} />
        <meshStandardMaterial color={g.toeColor} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.007, 0]} raycast={() => null}>
        <boxGeometry args={[toeW + 0.012, 0.012, toeD + 0.012]} />
        <meshBasicMaterial color={led} toneMapped={false} />
      </mesh>
      <WorldBox name={name} args={[w, bodyH, d]} position={[0, g.toeHeight + bodyH / 2, 0]} tile={1} castShadow receiveShadow
        userData={ACCENT}>
        {children}
      </WorldBox>
      {cap && (
        <RoundedBox args={[w + g.capOverhang * 2, capH, d + g.capOverhang * 2]} radius={g.capBevel} smoothness={2}
          position={[0, h - capH / 2, 0]} castShadow receiveShadow>
          <SurfaceMaterial finish={capFinish} color={capColor} />
        </RoundedBox>
      )}
    </group>
  );
}
