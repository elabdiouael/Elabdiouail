'use client';

import { useArchvizModel } from '@/scene/assets/useArchvizModel';

/**
 * Declarative placement of a real scanned model:
 * <ArchvizModel slot="vaseAntique" height={0.44} position={[x, surfaceY, z]} />
 * `position[1]` is the surface the model rests on (it is grounded flush on it).
 */
export function ArchvizModel({ slot, height, position = [0, 0, 0], rotation = [0, 0, 0], envMapIntensity }) {
  const object = useArchvizModel(slot, { height, surfaceY: 0, envMapIntensity });
  return (
    <group position={position} rotation={rotation}>
      <primitive object={object} />
    </group>
  );
}
