'use client';

import { useEffect, useRef } from 'react';
import { STRATA } from '@/config/strata.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { strataPaths } from '@/lib/strata';
import { ZelliMason } from './ZelliMason';
import { bootShare } from './bootProgress';
import styles from './StrataDoors.module.css';

const { layers, fillTo, followRate, robotRate, robotAt } = STRATA.museum;
const LAYERS = strataPaths(layers, fillTo);
/** A background tab or a long stall must not fast-forward the animation. */
const MAX_DELTA = 0.1;

/** One leaf of the door: its half of the wall, the first layer at the bottom. */
function Leaf({ side }) {
  return (
    <div className={`${styles.leaf} ${styles[side]}`}>
      <svg className={styles.earth} viewBox="0 0 1000 1000" preserveAspectRatio="none">
        {[...LAYERS].reverse().map(({ body, seam, color, line, top }) => (
          <g key={top} className={styles.layer} data-top={top}>
            <path d={body} fill={color} />
            <path d={seam} className={styles.seam} style={line && { stroke: line, opacity: 1 }} />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * The loading page itself: a wall of rammed earth that Zelli raises layer by layer as the museum really
 * loads. When the visitor enters, the wall splits in two leaves and slides open.
 */
export function StrataDoors({ open }) {
  const wall = useRef(null);
  const robot = useRef(null);
  const reduced = useReducedMotionRef();

  useEffect(() => {
    const groups = [...wall.current.querySelectorAll('[data-top]')].map((el) => ({ el, top: Number(el.dataset.top) }));
    let frame = 0;
    let shown = 0;
    let height = 0;
    let last = performance.now();
    const tick = (now) => {
      if (!robot.current) return; // the page left between two frames
      const delta = Math.min(MAX_DELTA, (now - last) / 1000);
      last = now;
      const share = bootShare();
      shown = share - shown < 0.002 || reduced.current ? share : shown + (share - shown) * (1 - Math.exp(-followRate * delta));
      const laid = LAYERS.reduce((high, l) => (l.top <= shown * fillTo + 1e-6 ? l.top : high), 0);
      groups.forEach(({ el, top }) => el.toggleAttribute('data-laid', top <= laid));
      height += (laid - height) * (reduced.current ? 1 : 1 - Math.exp(-robotRate * delta));
      robot.current.style.transform = `translate3d(${(robotAt * 100).toFixed(1)}vw, ${((1 - height) * 100).toFixed(2)}vh, 0)`;
      if (share < 1 || laid - height > 1e-4 || shown < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  return (
    <div ref={wall} className={open ? `${styles.wall} ${styles.open}` : styles.wall} aria-hidden="true">
      <Leaf side="left" />
      <Leaf side="right" />
      <div ref={robot} className={styles.robot}><ZelliMason /></div>
    </div>
  );
}
