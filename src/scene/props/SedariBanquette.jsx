'use client';

import { RoundedBox } from '@react-three/drei';
import { SCENE_CONFIG } from '@/config/scene.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';
import { UpholsteryMaterial } from '@/scene/materials/UpholsteryMaterial';

/**
 * Moroccan sedari banquette: oiled cedar plinth, linen-upholstered backrest
 * and mattresses, sculpted pinched-corner cushions + real scanned throw pillows.
 */
export function SedariBanquette({
  position,
  rotation = [0, 0, 0],
  length,
  kilimPBR,
  cushionGeos,
  pillowLayout,
  glbPillows = [],
}) {
  const { salon, colors, floorLayers, fabric, props } = SCENE_CONFIG;
  const depth = salon.benchDepth;
  const baseH = 0.16;
  const matH = 0.26;

  const seatSegments = Math.max(2, Math.round(length / 1.48));
  const segW = (length - 0.06) / seatSegments;

  return (
    <group position={[position[0], floorLayers.woodTopY, position[2]]} rotation={rotation}>
      {/* Recessed Dark Shadow Plinth for Grounded Heavy Contact */}
      <mesh position={[0, 0.03, -0.04]} receiveShadow>
        <boxGeometry args={[length - 0.14, 0.06, depth - 0.14]} />
        <meshStandardMaterial color="#1f150e" roughness={0.78} />
      </mesh>

      {/* Oiled Cedar Sedari Frame Base with Brushed Brass Fillet */}
      <mesh position={[0, 0.06 + (baseH - 0.04) / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, baseH - 0.04, depth]} />
        <PBRMaterial slot="cedar" repeat={[length / 1.5, 1]} roughness={0.8} />
      </mesh>
      <mesh position={[0, baseH - 0.015, depth / 2 + 0.005]}>
        <boxGeometry args={[length - 0.08, 0.016, 0.01]} />
        <meshStandardMaterial color={colors.brass} metalness={0.88} roughness={0.22} />
      </mesh>

      {/* Upholstered Linen Backrest Frame */}
      <RoundedBox
        args={[length, 0.56, 0.15]}
        radius={0.04}
        smoothness={2}
        position={[0, baseH + 0.28, -depth / 2 + 0.075]}
        castShadow
        receiveShadow
      >
        <UpholsteryMaterial color={colors.upholsteryBack} repeat={[length / 0.6, 1]} />
      </RoundedBox>

      {/* Segmented Plush Bouclé Seat Mattresses with Soft Beveled Seams */}
      {Array.from({ length: seatSegments }, (_, idx) => {
        const sx = -((seatSegments - 1) * segW) / 2 + idx * segW;
        return (
          <RoundedBox
            key={idx}
            args={[segW - 0.02, matH, depth - 0.1]}
            radius={0.055}
            smoothness={2}
            position={[sx, baseH + matH / 2, 0.04]}
            castShadow
            receiveShadow
          >
            <UpholsteryMaterial color={colors.upholsterySeat} repeat={[segW / 0.6, 2]} />
          </RoundedBox>
        );
      })}

      {/* Sculpted Pinched-Corner Plush Throw Pillows (Naturally Slumped & Layered!) */}
      {pillowLayout.map((p, idx) => (
        <mesh
          key={idx}
          geometry={cushionGeos[p.geoIdx]}
          position={[p.x, baseH + matH + p.yOffset, -depth / 2 + p.zOffset]}
          rotation={[p.tiltX, p.yaw, p.roll]}
          castShadow
          receiveShadow
        >
          {p.kilim ? (
            <meshPhysicalMaterial
              map={kilimPBR.map || null}
              roughness={0.88}
              sheen={fabric.sheen}
              sheenRoughness={fabric.sheenRoughness}
            />
          ) : (
            <UpholsteryMaterial color={p.color} repeat={[1.5, 1.5]} sheenColor={p.sheenColor} />
          )}
        </mesh>
      ))}

      {/* Real scanned chevron throw pillows leaning on the backrest */}
      {glbPillows.map((g) => (
        <ArchvizModel
          key={g.x}
          slot={g.slot}
          height={props.pillowHeight}
          position={[g.x, baseH + matH - 0.02, -depth / 2 + 0.3]}
          rotation={[0, Math.PI + g.yaw, 0]}
        />
      ))}
    </group>
  );
}

