'use client';

import { useEffect, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { FloorplanMark } from '@/portfolio2d/components/brand/FloorplanMark';
import styles from '@/portfolio2d/components/animation/DoorIris.module.css';

const { motion: { wipeMs }, doorway } = PORTFOLIO2D_CONFIG;

/** The veil with a doorway cut out of it, `open` = 0 (shut) to 1 (wider than the screen). */
function holeClip(open) {
  const w = doorway.width * open;
  const h = doorway.height * open;
  const [l, r, t, b] = [50 - w, 50 + w, 50 - h, 50 + h].map((n) => `${n.toFixed(2)}%`);
  return `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${l} ${t}, ${r} ${t}, ${r} ${b}, ${l} ${b}, ${l} ${t}, 0% 0%)`;
}

/** The way from the 2D pages into the museum: a doorway closes over the page while the floor plan draws itself. */
export function DoorIris({ onDone }) {
  const [open, setOpen] = useState(1);

  useEffect(() => {
    const start = setTimeout(() => setOpen(0), 30);
    const end = setTimeout(() => onDone?.(), wipeMs + 60);
    return () => {
      clearTimeout(start);
      clearTimeout(end);
    };
  }, [onDone]);

  return (
    <div className={styles.veil} style={{ clipPath: holeClip(open), transitionDuration: `${wipeMs}ms` }} aria-hidden="true">
      <FloorplanMark width={220} draw />
    </div>
  );
}
