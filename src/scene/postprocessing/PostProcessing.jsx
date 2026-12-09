'use client';

import { Bloom, EffectComposer, N8AO, SMAA, ToneMapping, Vignette } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';

/**
 * N8AO contact shadows → selective Bloom → SMAA → Vignette → ACES Filmic.
 * EffectComposer switches the renderer to NoToneMapping while mounted, so the
 * ToneMapping effect is the single ACES pass (no double tone-mapping).
 */
export function PostProcessing() {
  const { postprocessing: pp } = SCENE_CONFIG;
  const quality = useQualityPreset();

  return (
    <EffectComposer multisampling={0}>
      <N8AO
        halfRes={quality.aoHalfRes}
        aoSamples={quality.aoSamples}
        denoiseSamples={quality.aoDenoiseSamples}
        denoiseRadius={pp.aoDenoiseRadius}
        aoRadius={pp.aoRadius}
        intensity={pp.aoIntensity}
        distanceFalloff={pp.aoDistanceFalloff}
        color={pp.aoColor}
      />
      <Bloom
        mipmapBlur
        luminanceThreshold={pp.bloomThreshold}
        luminanceSmoothing={pp.bloomSmoothing}
        intensity={pp.bloomIntensity}
        radius={pp.bloomRadius}
      />
      <SMAA />
      <Vignette eskil={false} offset={pp.vignetteOffset} darkness={pp.vignetteDarkness} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
