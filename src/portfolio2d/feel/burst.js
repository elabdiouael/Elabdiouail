import { FEEL } from '@/config/feel.config';
import { setStageChaos } from '@/portfolio2d/components/voyage/stageState';
import { buzz } from '@/portfolio2d/feel/haptics';

let timer = 0;

/** Breaks the world on screen apart; it comes back together by itself. */
export function burstWorld() {
  setStageChaos(1);
  buzz('burst');
  clearTimeout(timer);
  timer = setTimeout(() => setStageChaos(0), FEEL.burstMs);
}

export function mendWorld() {
  clearTimeout(timer);
  setStageChaos(0);
}
