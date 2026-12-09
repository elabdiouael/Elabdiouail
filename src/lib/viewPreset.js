import { PLAYER_CONFIG } from '@/config/player.config';

/** `?view=<name>` QA/screenshot preset from player.config, or null. */
export function readViewPreset() {
  if (typeof window === 'undefined') return null;
  const name = new URLSearchParams(window.location.search).get('view');
  return (name && PLAYER_CONFIG.viewPresets[name]) || null;
}
