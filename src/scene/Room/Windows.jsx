'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { ArchitecturalWindow } from '@/scene/architecture/ArchitecturalWindow';

/** Placement of every glazed opening in the villa. */
export function Windows() {
  const { room, colors, materials, glass } = SCENE_CONFIG;
  const bronzeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: colors.darkBronze,
        metalness: materials.ironMetalness,
        roughness: materials.ironRoughness,
      }),
    [colors.darkBronze, materials.ironMetalness, materials.ironRoughness]
  );

  const glassMat = useMemo(() => new THREE.MeshPhysicalMaterial({ ...glass }), [glass]);

  useEffect(() => {
    return () => {
      bronzeMat.dispose();
      glassMat.dispose();
    };
  }, [bronzeMat, glassMat]);

  const t = room.wallThickness;
  const wx = room.halfWidth + t / 2;
  const px = room.patioHalfWidth + t / 2;
  const hz = room.halfDepth + t / 2;
  const pz = room.patioHalfDepth + t / 2;

  const winShared = { bronzeMat, glassMat };

  return (
    <group>
      {/* Floor-to-Ceiling Charcoal-Bronze Gallery Wing Windows */}
      <ArchitecturalWindow
        {...winShared}
        position={[-wx, 1.995, 0]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.2}
        height={3.71}
      />
      <ArchitecturalWindow
        {...winShared}
        position={[wx, 1.995, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.2}
        height={3.71}
      />
      {[-8.3, 8.3].map((xPos) => (
        <group key={xPos}>
          <ArchitecturalWindow {...winShared} position={[xPos, 1.995, -pz]} width={2.2} height={3.71} />
          <ArchitecturalWindow
            {...winShared}
            position={[xPos, 1.995, pz]}
            rotation={[0, Math.PI, 0]}
            width={2.2}
            height={3.71}
          />
        </group>
      ))}

      {/* South Moroccan Salon Serjem Trio */}
      <ArchitecturalWindow
        {...winShared}
        position={[0, 2.485, hz]}
        rotation={[0, Math.PI, 0]}
        width={4.6}
        height={2.53}
      />
      <ArchitecturalWindow
        {...winShared}
        position={[-px, 2.485, 8.9]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.5}
        height={2.53}
      />
      <ArchitecturalWindow
        {...winShared}
        position={[px, 2.485, 8.9]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.5}
        height={2.53}
      />

      {/* North Stairwell Curtain-Wall & Panoramic Mezzanine Window */}
      <ArchitecturalWindow {...winShared} position={[1.2, 4.425, -hz]} width={4.8} height={2.45} />
      <ArchitecturalWindow
        {...winShared}
        position={[-px, 2.925, -8.9]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.4}
        height={5.15}
        drapes={false}
      />
      <ArchitecturalWindow
        {...winShared}
        position={[px, 1.625, -8.9]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.2}
        height={1.35}
        drapes={false}
      />

    </group>
  );
}
