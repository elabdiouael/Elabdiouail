'use client';

import {
  Bloom,
  BrightnessContrast,
  EffectComposer,
  N8AO,
  Noise,
  SMAA,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';

/**
 * Half-res N8AO → selective Bloom → SMAA → AgX tone mapping → filmic grade
 * (gentle contrast curve, photographic grain, vignette).
 *
 * EffectComposer sets the renderer to NoToneMapping while mounted, so the AgX
 * ToneMapping effect is the single tone-mapping step. Grading runs after it,
 * in display space, which is where a photographic S-curve belongs.
 */
export function PostProcessing() {
  const { postprocessing: pp } = SCENE_CONFIG;
  const quality = useQualityPreset();

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      {quality.ao ? (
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
      ) : (
        <></>
      )}
      {quality.bloom ? (
        <Bloom
          mipmapBlur
          luminanceThreshold={pp.bloomThreshold}
          luminanceSmoothing={pp.bloomSmoothing}
          intensity={pp.bloomIntensity}
          radius={pp.bloomRadius}
        />
      ) : (
        <></>
      )}
      <SMAA />
      <ToneMapping mode={ToneMappingMode.AGX} />
      <BrightnessContrast brightness={pp.brightness} contrast={pp.contrast} />
      {quality.grain ? (
        <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={pp.grain} />
      ) : (
        <></>
      )}
      <Vignette eskil={false} offset={pp.vignetteOffset} darkness={pp.vignetteDarkness} />
    </EffectComposer>
  );
}
