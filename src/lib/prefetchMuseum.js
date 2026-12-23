import { getDeviceProfile } from '@/lib/deviceProfile';

export const loadExperience = () => import('@/scene/Experience');
export const loadHud = () => import('@/ui/HUD/HUD');

let started = false;

/**
 * Called when the visitor points at a door to the museum: the code, and with it the
 * models and textures, are already on their way when the click lands.
 */
export function prefetchMuseum() {
  if (started) return;
  const { webgl2, slowNetwork } = getDeviceProfile();
  if (!webgl2 || slowNetwork) return;
  started = true;
  Promise.all([loadExperience(), loadHud()]).catch(() => { started = false; });
}
