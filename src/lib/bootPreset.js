import { QUALITY_PRESETS } from '@/config/quality.config';
import { useGameStore } from '@/store/useGameStore';

let preset = null;

/**
 * The preset the current 3D scene was built with. Choices that cannot change while it
 * runs (material types, antialiasing, reflection size) read this one, never the live preset.
 */
export function bootPreset() {
  preset ??= QUALITY_PRESETS[useGameStore.getState().quality];
  return preset;
}

/** Called when a new scene starts mounting. */
export function lockBootPreset() {
  preset = null;
  return bootPreset();
}
