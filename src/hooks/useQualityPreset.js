import { QUALITY_PRESETS } from '@/config/quality.config';
import { useGameStore } from '@/store/useGameStore';

/** Returns the active graphics preset object (Ultra / Balanced). */
export function useQualityPreset() {
  const quality = useGameStore((s) => s.quality);
  return QUALITY_PRESETS[quality];
}
