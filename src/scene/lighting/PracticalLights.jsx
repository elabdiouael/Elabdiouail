'use client';

import { FURNITURE } from '@/config/furniture.config';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

/**
 * The only real point lights in the museum (~2700K, physical decay, no shadows):
 * the reading-nook lamp pooling warm light on the chairs, and a soft accent over
 * the reception desk. The bulb itself is a small emissive sphere bloom catches. Baked mode keeps only the bulb.
 */
export function PracticalLights() {
  const { nookLamp, reception } = LIGHTING_CONFIG.practicals;
  const { bulb } = FURNITURE.nook;
  const baked = useLightingStore(selectBakedActive);
  return (
    <>
      {!baked && <pointLight position={bulb} color={nookLamp.color} intensity={nookLamp.intensity} distance={nookLamp.distance} decay={nookLamp.decay} />}
      <mesh position={bulb} raycast={() => null}>
        <sphereGeometry args={[0.035, 12, 8]} />
        <meshBasicMaterial color={nookLamp.color} toneMapped={false} />
      </mesh>
      {!baked && <pointLight position={reception.pos} color={reception.color} intensity={reception.intensity} distance={reception.distance} decay={reception.decay} />}
    </>
  );
}
