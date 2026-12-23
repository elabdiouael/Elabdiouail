'use client';

import { useEffect } from 'react';
import { QUALITY_CONFIG } from '@/config/quality.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { getDeviceProfile } from '@/lib/deviceProfile';
import { upgradeTextures } from '@/scene/assets/textureUpgrade';
import { useGameStore } from '@/store/useGameStore';

const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

/** Streams the full-size textures once the visitor is inside, on presets that want them. */
export function TextureUpgrader() {
  const { fullTextures } = useQualityPreset();
  const inside = useGameStore((s) => s.sceneReady && s.phase !== 'start');
  const run = fullTextures && inside;

  useEffect(() => {
    if (!run || getDeviceProfile().slowNetwork) return undefined;
    const { startDelayMs, intervalMs } = QUALITY_CONFIG.textureStream;
    let active = true;
    const pause = async () => {
      await wait(intervalMs);
      return active;
    };
    wait(startDelayMs)
      .then(() => active && upgradeTextures(pause))
      .catch((err) => console.info('[assets] keeping the small textures:', err.message));
    return () => { active = false; };
  }, [run]);

  return null;
}
