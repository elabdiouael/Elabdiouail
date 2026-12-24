import { QUALITY_PRESETS } from '@/config/quality.config';

/** The main pointer is a finger: a phone or a tablet. */
export const isTouchDevice = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(pointer: coarse)').matches);

/** Can this machine be offered the preset `key`? Ultra is for computers only. */
export const presetAvailable = (key) => Boolean(QUALITY_PRESETS[key]) && !(QUALITY_PRESETS[key].computersOnly && isTouchDevice());
