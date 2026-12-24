import { activePreset } from '@/lib/activePreset';
import { useGameStore } from '@/store/useGameStore';

/** Settings of the active graphics preset on this machine. */
export const useQualityPreset = () => activePreset(useGameStore((s) => s.quality));
