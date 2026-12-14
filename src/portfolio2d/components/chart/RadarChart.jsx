'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { gsap } from '@/portfolio2d/motion/gsap';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import styles from '@/portfolio2d/components/chart/RadarChart.module.css';

const { radar } = PORTFOLIO2D_CONFIG.level;
const C = radar.size / 2;

const point = (i, n, value) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  const r = (value / 100) * radar.radius;
  return [C + Math.cos(a) * r, C + Math.sin(a) * r];
};
const polygon = (values) => values.map((v, i) => point(i, values.length, v).join(',')).join(' ');

/**
 * Zellige-style radar: an N-gon web with a rotated twin (khatam echo), the
 * skill polygon morphing between datasets (GSAP), and hoverable vertices
 * that reveal each value. `axes` = [{ label, value }].
 */
export function RadarChart({ axes, accent, active, onActive }) {
  const n = axes.length;
  const shape = useRef(null);
  const shown = useRef(axes.map(() => 0));
  const [dots, setDots] = useState(() => axes.map(() => 0));
  const target = useMemo(() => axes.map((a) => a.value), [axes]);

  useEffect(() => {
    const from = target.map((_, i) => shown.current[i] ?? 0);
    const state = { t: 0 };
    const apply = (k) => {
      const now = target.map((v, i) => from[i] + (v - from[i]) * k);
      shown.current = now;
      shape.current?.setAttribute('points', polygon(now));
      setDots(now);
    };
    if (!motionAllowed()) { apply(1); return undefined; }
    const tw = gsap.to(state, { t: 1, duration: radar.morphSec, ease: 'expo.out', onUpdate: () => apply(state.t) });
    return () => tw.kill();
  }, [target]);

  const rings = Array.from({ length: radar.rings }, (_, i) => ((i + 1) / radar.rings) * 100);
  return (
    <svg className={styles.radar} viewBox={`0 0 ${radar.size} ${radar.size}`} role="img" aria-label={axes.map((a) => `${a.label} ${a.value}`).join(', ')} style={{ '--accent': accent }}>
      <g className={styles.web}>
        {rings.map((r) => <polygon key={r} points={polygon(axes.map(() => r))} />)}
        <polygon className={styles.twin} points={polygon(axes.map(() => 100))} transform={`rotate(${180 / n} ${C} ${C})`} />
        {axes.map((a, i) => {
          const [x, y] = point(i, n, 100);
          return <line key={a.label} x1={C} y1={C} x2={x} y2={y} />;
        })}
      </g>
      <polygon ref={shape} className={styles.shape} points={polygon(axes.map(() => 0))} />
      {axes.map((a, i) => {
        const [x, y] = point(i, n, dots[i] ?? 0);
        const [lx, ly] = point(i, n, radar.labelAt);
        const on = active === a.label;
        return (
          <g key={a.label} className={styles.vertex} data-on={on || undefined} onPointerEnter={() => onActive?.(a.label)} onPointerLeave={() => onActive?.(null)}>
            <circle cx={x} cy={y} r={on ? 7 : 4.5} />
            <text x={lx} y={ly} textAnchor={lx < C - 4 ? 'end' : lx > C + 4 ? 'start' : 'middle'} dominantBaseline="middle">
              {a.label}{on ? ` · ${a.value}` : ''}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
