import { GI_CONFIG } from '@/config/gi.config';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

/**
 * Multiplier for a real-time fill light: 1 in Real-Time mode, the configured
 * `baked.fillScale[key]` when Cycles lightmaps already supply that light.
 */
export function useBakedScale(key) {
  const active = useLightingStore(selectBakedActive);
  return active ? GI_CONFIG.baked.fillScale[key] ?? 1 : 1;
}
