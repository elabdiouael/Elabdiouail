'use client';

import { SCENE_CONFIG } from '@/config/scene.config';

/**
 * Carved plaster taka niche: proud stucco arch surround, shadowed recess panel,
 * small shelf and a warm hidden LED uplight washing the back panel.
 */
export function TakaNiche({ position, rotation }) {
  const { microDetails: m, colors } = SCENE_CONFIG;
  const [w, h] = m.nicheSize;
  const archR = w / 2;
  return (
    <group position={position} rotation={rotation}>
      {/* Surround frame (two jambs + arch crown) */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (archR + m.nicheFrame / 2), 0, m.nicheProud / 2]} castShadow receiveShadow>
          <boxGeometry args={[m.nicheFrame, h, m.nicheProud]} />
          <meshStandardMaterial color={colors.wallArchTrim} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, h / 2, m.nicheProud / 2]} rotation={[0, 0, 0]} castShadow receiveShadow>
        <torusGeometry args={[archR + m.nicheFrame / 2, m.nicheFrame / 2, 8, 24, Math.PI]} />
        <meshStandardMaterial color={colors.wallArchTrim} roughness={0.8} />
      </mesh>
      {/* Back panel (warm uplit) */}
      <mesh position={[0, 0, 0.004]} receiveShadow>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial color={m.nicheBackColor} emissive={m.uplightColor} emissiveIntensity={m.uplightGlow} roughness={0.9} />
      </mesh>
      <mesh position={[0, h / 2, 0.004]}>
        <circleGeometry args={[archR, 24, 0, Math.PI]} />
        <meshStandardMaterial color={m.nicheBackColor} emissive={m.uplightColor} emissiveIntensity={m.uplightGlow * 0.6} roughness={0.9} />
      </mesh>
      {/* Cedar shelf with concealed LED strip */}
      <mesh position={[0, -h / 2 + 0.02, m.nicheProud / 2]} castShadow receiveShadow>
        <boxGeometry args={[w + m.nicheFrame * 2, 0.04, m.nicheProud + 0.04]} />
        <meshStandardMaterial color={colors.cedarWood} roughness={0.6} />
      </mesh>
      <mesh position={[0, -h / 2 + 0.042, 0.02]}>
        <boxGeometry args={[w * 0.9, 0.006, 0.01]} />
        <meshStandardMaterial color="#fff3dc" emissive={m.uplightColor} emissiveIntensity={m.ledStripIntensity} />
      </mesh>
    </group>
  );
}
