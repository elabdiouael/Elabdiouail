import { useBootStore } from '@/store/useBootStore';

/** Share of the whole wait each stage stands for: [start, end]. */
const SPAN = { engine: [0.02, 0.12], assets: [0.12, 0.62], shaders: [0.62, 0.76], light: [0.76, 0.99], ready: [1, 1] };

export const STAGE_LABEL = {
  engine: 'Opening the workshop',
  assets: 'Bringing in the furniture',
  shaders: 'Polishing the stone',
  light: 'Letting the light in',
  ready: 'The museum is open',
};

/** Overall progress 0..1 of the museum starting. */
export function bootShare({ stage, progress } = useBootStore.getState()) {
  const [from, to] = SPAN[stage];
  return from + (to - from) * Math.min(1, progress);
}
