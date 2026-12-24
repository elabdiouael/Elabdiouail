'use client';

import { useText } from '@/hooks/useText';
import { useLightingStore } from '@/store/useLightingStore';
import { Segmented } from './Segmented';

/** Menu switch, shown only once the baked lightmaps are loaded. */
export function LightingToggle() {
  const { menu } = useText();
  const status = useLightingStore((s) => s.bakeStatus);
  const preferBaked = useLightingStore((s) => s.preferBaked);
  const setPreferBaked = useLightingStore((s) => s.setPreferBaked);
  if (status !== 'ready') return null;
  return <Segmented compact label={menu.lighting} options={[[true, menu.baked], [false, menu.realTime]]} value={preferBaked} onPick={setPreferBaked} />;
}
