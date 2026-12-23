'use client';

import { AssetBoundary } from '@/scene/assets/AssetBoundary';
import { useArchvizModel } from '@/scene/assets/useArchvizModel';

function LoadedModel({ slot, height, envMapIntensity }) {
  return <primitive object={useArchvizModel(slot, { height, surfaceY: 0, envMapIntensity })} />;
}

/**
 * Declarative placement of a real scanned model:
 * <ArchvizModel slot="vaseAntique" height={0.44} position={[x, surfaceY, z]} />
 * `position[1]` is the surface the model rests on (it is grounded flush on it).
 */
export function ArchvizModel({ slot, height, position = [0, 0, 0], rotation = [0, 0, 0], envMapIntensity }) {
  return (
    <group position={position} rotation={rotation}>
      <AssetBoundary>
        <LoadedModel slot={slot} height={height} envMapIntensity={envMapIntensity} />
      </AssetBoundary>
    </group>
  );
}
