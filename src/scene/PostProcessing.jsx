'use client';

import {
  Bloom,
  EffectComposer,
  N8AO,
  SMAA,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import { SCENE_CONFIG } from '@/config/scene.config';

export function PostProcessing() {
  const { postprocessing } = SCENE_CONFIG;

  return (
    <EffectComposer multisampling={0}>
      <N8AO
        halfRes
        aoSamples={8}
        denoiseSamples={4}
        denoiseRadius={12}
        aoRadius={postprocessing.aoRadius}
        intensity={postprocessing.aoIntensity}
        distanceFalloff={postprocessing.aoDistanceFalloff}
        color="#2e241b"
      />
      <Bloom
        mipmapBlur
        luminanceThreshold={postprocessing.bloomThreshold}
        intensity={postprocessing.bloomIntensity}
        radius={0.6}
      />
      <SMAA />
      <Vignette
        eskil={false}
        offset={postprocessing.vignetteOffset}
        darkness={postprocessing.vignetteDarkness}
      />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
