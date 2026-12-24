'use client';

import { QUALITY_PRESETS } from '@/config/quality.config';
import { useText } from '@/hooks/useText';
import { presetAvailable } from '@/lib/presetAvailable';
import { useGameStore } from '@/store/useGameStore';
import { Segmented } from './Segmented';

/** Menu switch: graphics presets this device can run (Ultra on computers only). */
export function QualityToggle() {
  const { menu } = useText();
  const quality = useGameStore((s) => s.quality);
  const setQuality = useGameStore((s) => s.setQuality);
  const options = Object.entries(QUALITY_PRESETS).filter(([key]) => presetAvailable(key)).map(([key, preset]) => [key, preset.label]);
  return <Segmented label={menu.graphics} options={options} value={quality} onPick={setQuality} />;
}
