'use client';

import { useEffect, useState } from 'react';

/** True while `ref` intersects the viewport (+ margin) and the tab is visible. */
export function useInView(ref, { rootMargin = '120px', once = false } = {}) {
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting && once) io.disconnect();
    }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, once]);

  useEffect(() => {
    const sync = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  return inView && tabVisible;
}
