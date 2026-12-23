import { BOOT_CONFIG } from '@/config/device.config';
import { useBootStore } from '@/store/useBootStore';
import { useGameStore } from '@/store/useGameStore';

/**
 * Crash guard. Each start of the 3D scene is counted in sessionStorage and cleared once
 * the museum is on screen, so a tab that crashed, froze or lost its GPU comes back on Lite.
 */
function readAttempts() {
  try {
    return Number(window.sessionStorage.getItem(BOOT_CONFIG.attemptsKey)) || 0;
  } catch {
    return 0;
  }
}

function writeAttempts(n) {
  try {
    if (n) window.sessionStorage.setItem(BOOT_CONFIG.attemptsKey, String(n));
    else window.sessionStorage.removeItem(BOOT_CONFIG.attemptsKey);
  } catch {
    /* storage unavailable: no crash guard */
  }
}

/** Call when the 3D scene starts mounting. An unfinished earlier start forces Lite. */
export function beginBoot() {
  const failed = readAttempts();
  writeAttempts(failed + 1);
  if (failed > 0) useGameStore.getState().forceQuality('lite');
}

export const endBoot = () => writeAttempts(0);

/** Restarts the page straight into the museum on the Lite preset. */
export function restartLite() {
  writeAttempts(1);
  const url = new URL(window.location.href);
  url.searchParams.set('mode', '3d');
  window.location.replace(url);
}

/**
 * The scene threw or the GPU dropped it: one clean restart on Lite, then the 2D site
 * with an explanation. `reason`: 'lost' | 'failed'.
 */
export function recoverScene(reason) {
  const { quality, openClassicView } = useGameStore.getState();
  if (quality !== 'lite' && readAttempts() <= 1) {
    restartLite();
    return;
  }
  writeAttempts(0);
  useBootStore.getState().setProblem(reason);
  openClassicView();
}
