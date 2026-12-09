'use client';

import { useEffect, useState } from 'react';
import { perfStats } from '@/scene/core/perfStats';
import { useGameStore } from '@/store/useGameStore';
import styles from './PerfCounter.module.css';

const REFRESH_MS = 500;

/** FPS / frame time / draw calls / triangles readout (F key or Esc menu). */
export function PerfCounter() {
  const showPerf = useGameStore((s) => s.showPerf);
  const quality = useGameStore((s) => s.quality);
  const [stats, setStats] = useState(perfStats);

  useEffect(() => {
    if (!showPerf) return undefined;
    const id = setInterval(() => setStats({ ...perfStats }), REFRESH_MS);
    return () => clearInterval(id);
  }, [showPerf]);

  if (!showPerf) return null;
  return (
    <dl className={styles.panel} aria-label="Rendering statistics">
      <div><dt>FPS</dt><dd>{stats.fps}</dd></div>
      <div><dt>ms</dt><dd>{stats.frameMs.toFixed(1)}</dd></div>
      <div><dt>Draws</dt><dd>{stats.calls}</dd></div>
      <div><dt>Tris</dt><dd>{(stats.triangles / 1000).toFixed(0)}k</dd></div>
      <div><dt>Preset</dt><dd>{quality}</dd></div>
    </dl>
  );
}
