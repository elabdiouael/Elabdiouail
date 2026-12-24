'use client';

import { useQualityPreset } from '@/hooks/useQualityPreset';
import { DirectRender } from './DirectRender';
import { FilmRender } from './FilmRender';

/** Who draws the frame: the film pipeline, or on Lite one pass straight to the canvas. */
export function PostProcessing() {
  return useQualityPreset().composer ? <FilmRender /> : <DirectRender />;
}
