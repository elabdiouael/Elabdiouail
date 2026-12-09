'use client';

import { useEffect, useState } from 'react';
import { probeVideo } from '@/scene/exhibits/videoExhibitManager';

/** 'checking' | 'ready' | 'missing' for a project's MP4 (shares the scene's HEAD probe cache). */
export function useVideoAvailability(url) {
  const [state, setState] = useState({ url, status: 'checking' });
  useEffect(() => {
    let alive = true;
    probeVideo(url).then((ok) => alive && setState({ url, status: ok ? 'ready' : 'missing' }));
    return () => {
      alive = false;
    };
  }, [url]);
  return state.url === url ? state.status : 'checking';
}
