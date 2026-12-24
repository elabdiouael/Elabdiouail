import { QUALITY_PRESETS } from '@/config/quality.config';
import { getDeviceProfile } from '@/lib/deviceProfile';

const cache = new Map();

/** The preset `key` as this machine runs it: see `touch` and `startScale` in quality.config.js. */
export function activePreset(key) {
  if (cache.has(key)) return cache.get(key);
  const { isTouch, power } = getDeviceProfile();
  const base = QUALITY_PRESETS[key];
  const preset = { ...base, ...(isTouch && base.touch) };
  if (power !== 'strong') preset.probes = 'baked';
  if (power === 'weak') preset.fullTextures = false;
  if (typeof window !== 'undefined') cache.set(key, preset);
  return preset;
}
