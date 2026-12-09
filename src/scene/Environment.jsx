'use client';

import { Environment as DreiEnvironment, Sky } from '@react-three/drei';
import { SCENE_CONFIG } from '@/config/scene.config';

export function Environment() {
  const { colors, fog, lighting } = SCENE_CONFIG;

  return (
    <>
      <color attach="background" args={[colors.background]} />
      <fogExp2 attach="fog" args={[colors.fog, fog.density]} />

      <Sky
        distance={450}
        sunPosition={lighting.directionalPosition}
        inclination={0.5}
        azimuth={0.25}
        mieCoefficient={0.004}
        mieDirectionalG={0.82}
        rayleigh={1.15}
        turbidity={5.0}
      />

      {/* Real Locally-Bundled CC0 Mediterranean Sky HDRI for Authentic PBR IBL Reflections */}
      <DreiEnvironment
        files="/hdri/mediterranean_sky_1k.hdr"
        environmentIntensity={lighting.environmentIntensity}
      />
    </>
  );
}
