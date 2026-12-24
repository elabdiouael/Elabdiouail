'use client';

import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';
import { createFilmPipeline } from './createFilmPipeline';

/** The full picture (Performance, High, Ultra): the scene in HDR, then developed like a photograph. */
export function FilmRender() {
  const gl = useThree((s) => s.gl);
  const { contactShade, contactSamples, bloom, grain } = useQualityPreset();
  const baked = useLightingStore(selectBakedActive);
  const contact = contactShade === 'always' || (contactShade === 'unbaked' && !baked) ? contactSamples : 0;
  const pipeline = useMemo(() => createFilmPipeline(gl, { contact, bloom, grain }), [gl, contact, bloom, grain]);
  useEffect(() => () => pipeline.dispose(), [pipeline]);
  useFrame(({ scene, camera }) => pipeline.render(scene, camera), 1);
  return null;
}
