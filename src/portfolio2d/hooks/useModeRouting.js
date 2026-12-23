'use client';

import { useEffect, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { getExhibitById } from '@/data/exhibitRegistry';
import { useBootStore } from '@/store/useBootStore';
import { useGameStore } from '@/store/useGameStore';

const { modeParam, exhibitParam, narrowMaxWidth, default2D } = PORTFOLIO2D_CONFIG.routing;

/** Exhibit requested by `?exhibit=` while landing in 2D (read once by the 2D site). */
let pendingExhibit2D = null;
export function takePendingExhibit2D() {
  const id = pendingExhibit2D;
  pendingExhibit2D = null;
  return id;
}

/**
 * Resolves the starting mode once device capabilities are known:
 * `?mode=2d|3d` wins; otherwise 2D (config default2D), or touch / narrow screens.
 * `?exhibit=<id>` deep-links to that exhibit in either mode. Afterwards the
 * URL's `mode` follows the store (replaceState, no history spam).
 */
export function useModeRouting({ isReady, hasWebGL, isTouch }) {
  const [routed, setRouted] = useState(false);
  const isClassicView = useGameStore((s) => s.isClassicView);

  useEffect(() => {
    if (!isReady || routed) return;
    const params = new URLSearchParams(window.location.search);
    const asked = params.get(modeParam);
    const exhibit = getExhibitById(params.get(exhibitParam)) ? params.get(exhibitParam) : null;
    const narrow = window.innerWidth < narrowMaxWidth;
    const want2D = !hasWebGL || asked === '2d' || (asked !== '3d' && (default2D || isTouch || narrow));
    const { openClassicView, enterMuseumAt } = useGameStore.getState();
    if (asked === '3d' && !hasWebGL) useBootStore.getState().setProblem('unsupported');
    if (want2D) {
      pendingExhibit2D = exhibit;
      openClassicView();
    } else if (exhibit) {
      enterMuseumAt(exhibit);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot routing gate
    setRouted(true);
  }, [isReady, hasWebGL, isTouch, routed]);

  useEffect(() => {
    if (!routed) return;
    const url = new URL(window.location.href);
    url.searchParams.set(modeParam, isClassicView ? '2d' : '3d');
    url.searchParams.delete(exhibitParam);
    window.history.replaceState(null, '', url);
  }, [routed, isClassicView]);

  return routed;
}
