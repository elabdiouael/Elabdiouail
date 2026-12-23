'use client';

import {
  Bloom,
  EffectComposer,
  N8AO,
  Noise,
  SMAA,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import { GI_CONFIG } from '@/config/gi.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { useGameStore } from '@/store/useGameStore';
import { DirectRender } from './DirectRender';
import { FilmGrade } from './FilmGrade';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

/**
 * Half-res N8AO → selective Bloom → SMAA → AgX tone mapping → filmic grade
 * (white balance, S-curve, photographic grain, vignette).
 *
 * EffectComposer sets the renderer to NoToneMapping while mounted, so the AgX
 * ToneMapping effect is the single tone-mapping step. Grading runs after it,
 * in display space, which is where a photographic S-curve belongs. Lite skips it all.
 */
export function PostProcessing() {
  return useQualityPreset().composer ? <Composer /> : <DirectRender />;
}

function Composer() {
  const { postprocessing: pp } = SCENE_CONFIG;
  const quality = useQualityPreset();
  const presetKey = useGameStore((s) => s.quality);
  const baked = useLightingStore(selectBakedActive);
  // Cycles already ray-traced the AO into the lightmaps: skip N8AO on lighter presets.
  const aoOn = quality.ao && !(baked && GI_CONFIG.baked.disableAOOn.includes(presetKey));

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      {aoOn ? (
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
          levels={pp.bloomLevels}
        />
      ) : (
        <></>
      )}
      <SMAA />
      <ToneMapping mode={ToneMappingMode.AGX} />
      <FilmGrade />
      {quality.grain ? (
        <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={pp.grain} />
      ) : (
        <></>
      )}
      <Vignette eskil={false} offset={pp.vignetteOffset} darkness={pp.vignetteDarkness} />
    </EffectComposer>
  );
}
