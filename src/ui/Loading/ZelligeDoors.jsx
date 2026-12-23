'use client';

import { useEffect, useRef } from 'react';
import { ZELLIGE } from '@/config/zellige.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { ZelliMason } from './ZelliMason';
import { bootShare } from './bootProgress';
import { createZelligeWall } from './zelligeWall';
import styles from './ZelligeDoors.module.css';

const { followRate, robotRate } = ZELLIGE.wall;
/** A background tab or a long stall must not fast-forward the animation. */
const MAX_DELTA = 0.1;
const TURN = Math.PI * 2;

/**
 * The loading page itself: a wall of zellige that Zelli lays tile by tile as the museum
 * really loads. When the visitor enters, the wall splits in two leaves and slides open.
 * `holeRef` = the plaque in the middle; the spiral of tiles starts at its edge.
 */
export function ZelligeDoors({ open, holeRef }) {
  const left = useRef(null);
  const right = useRef(null);
  const robot = useRef(null);
  const reduced = useReducedMotionRef();

  useEffect(() => {
    let frame = 0;
    let wall;
    let shown = 0;
    let last = performance.now();
    const at = { angle: -Math.PI / 2, radius: window.innerHeight / 2 };

    const build = () => {
      const hole = holeRef.current.getBoundingClientRect();
      wall = createZelligeWall([left.current, right.current], { width: window.innerWidth, height: window.innerHeight, hole });
    };
    const tick = (now) => {
      const delta = Math.min(MAX_DELTA, (now - last) / 1000);
      last = now;
      const share = bootShare();
      shown = share - shown < 0.002 || reduced.current ? share : shown + (share - shown) * (1 - Math.exp(-followRate * delta));
      const tile = wall.step(shown, delta, reduced.current);
      const k = 1 - Math.exp(-robotRate * delta);
      // Around the plaque, never through it: the angle only moves forward.
      const ahead = tile.angle - at.angle;
      at.angle += (ahead - Math.floor(ahead / TURN + 0.1) * TURN) * k;
      at.radius += (tile.radius - at.radius) * k;
      const x = window.innerWidth / 2 + Math.cos(at.angle) * at.radius;
      const y = window.innerHeight / 2 + Math.sin(at.angle) * at.radius;
      if (robot.current) robot.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (!(share === 1 && tile.done)) frame = requestAnimationFrame(tick);
    };
    const onResize = () => {
      build();
      cancelAnimationFrame(frame);
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    onResize();
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
    };
  }, [holeRef, reduced]);

  return (
    <div className={open ? `${styles.wall} ${styles.open}` : styles.wall} aria-hidden="true">
      <canvas ref={left} className={`${styles.leaf} ${styles.left}`} />
      <canvas ref={right} className={`${styles.leaf} ${styles.right}`} />
      <div ref={robot} className={styles.robot}><ZelliMason /></div>
    </div>
  );
}
