'use client';

import { useEffect, useRef, useState } from 'react';
import { ROBOT } from '@/config/robot.config';
import { starPoints } from '@/lib/zellige';
import styles from './ZelligeFrame.module.css';

const { cell, layMs, glazes } = ROBOT.bubble.frame;
const STAR = starPoints().map(([x, y]) => `${(x * cell).toFixed(2)},${(y * cell).toFixed(2)}`).join(' ');

/** Centers of the stars around a box, clockwise from the middle of the bottom edge (nearest to Zelli). */
function starsAround(width, height) {
  const across = Math.max(2, Math.round(width / cell) - 1);
  const down = Math.max(1, Math.round(height / cell) - 1);
  const x = (i) => cell / 2 + (i * (width - cell)) / across;
  const y = (j) => cell / 2 + (j * (height - cell)) / down;
  const ring = [
    ...Array.from({ length: across }, (_, i) => [x(across - i), y(down)]),
    ...Array.from({ length: down }, (_, j) => [x(0), y(down - j)]),
    ...Array.from({ length: across }, (_, i) => [x(i), y(0)]),
    ...Array.from({ length: down }, (_, j) => [x(across), y(j)]),
  ];
  const first = Math.round(across / 2);
  return [...ring.slice(first), ...ring.slice(0, first)];
}

/**
 * Border of zellige stars around its parent (which must be positioned): they are laid one after
 * another, then turn to gold one by one over `seconds`, so the frame shows how long Zelli's words stay.
 */
export function ZelligeFrame({ seconds = 0 }) {
  const ref = useRef(null);
  const [{ width, height }, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stars = width ? starsAround(width, height) : [];
  return (
    <svg ref={ref} className={styles.frame} aria-hidden="true">
      {stars.map(([x, y], i) => (
        <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
          <polygon points={STAR} className={styles.star} fill={glazes[i % glazes.length]} style={{ animationDelay: `${i * layMs}ms` }} />
          {seconds > 0 && <polygon points={STAR} className={styles.gold} style={{ animationDelay: `${((i + 1) / stars.length) * seconds}s` }} />}
        </g>
      ))}
    </svg>
  );
}
