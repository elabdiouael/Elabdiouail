'use client';

import { useEffect, useState } from 'react';

/** { active, progress }: section id nearest the viewport's upper third, page scroll progress 0..1. */
export function useActiveSection(ids) {
  const [state, setState] = useState({ active: ids[0], progress: 0 });

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let active = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      setState((s) => (s.active === active && Math.abs(s.progress - progress) < 0.002 ? s : { active, progress }));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return state;
}
