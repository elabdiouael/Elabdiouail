'use client';

import { useEffect, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { setStageTint } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { DemoPanel } from '@/portfolio2d/components/demo/DemoPanel';
import { useTicker } from '@/portfolio2d/components/demo/useTicker';
import { GEAR_BOXES, WorkerFigure } from '@/portfolio2d/components/demo/WorkerFigure';
import styles from '@/portfolio2d/components/demo/Demo.module.css';
import vd from '@/portfolio2d/components/demo/VisionDemo.module.css';

const { demos, personas } = PORTFOLIO2D_CONFIG;
const cfg = demos.vision;
const conf = (item, on) => (0.86 + ((item.length * 7 + (on ? 3 : 5)) % 13) / 100).toFixed(2);

/** SafeVision: take gear off the worker, run the scan, read the detections and the verdict. */
export function VisionDemo({ title, note, active }) {
  const [worn, setWorn] = useState(() => Object.fromEntries(cfg.gear.map((g) => [g, true])));
  const [scanned, setScanned] = useState(null);
  const { t, running, start } = useTicker(cfg.scanMs);
  const done = scanned && !running && t >= 1;
  const missing = done ? cfg.gear.filter((g) => !scanned[g]) : [];

  useEffect(() => {
    if (active && done) setStageTint(missing.length ? personas.architect.color : personas.artisan.color, 0.55);
  }, [active, done, missing.length]);

  const toggle = (g) => {
    setWorn((w) => ({ ...w, [g]: !w[g] }));
    setScanned(null);
  };
  const scan = () => {
    setScanned(worn);
    start();
  };

  return (
    <DemoPanel title={title} note={note}>
      <div className={vd.layout}>
        <svg className={vd.frame} viewBox="0 0 200 260" role="img" aria-label={done ? (missing.length ? `Non-compliant: missing ${missing.join(', ')}` : 'Compliant') : 'Camera feed'}>
          <rect width="200" height="260" className={vd.feed} />
          <WorkerFigure worn={worn} />
          {running && <rect x="0" y={t * 260 - 8} width="200" height="8" className={vd.scanline} />}
          {done && cfg.gear.map((g) => {
            const b = GEAR_BOXES[g];
            const on = scanned[g];
            return (
              <g key={g} className={vd.box} data-ok={on}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} />
                <text x={b.x + 2} y={b.y - 3}>{on ? g : `no_${g}`} {conf(g, on)}</text>
              </g>
            );
          })}
          <text x="8" y="252" className={vd.hud}>CAM-03 · {running ? 'SCANNING' : 'LIVE'}</text>
        </svg>
        <div className={vd.side}>
          <fieldset className={vd.gear}>
            <legend className={styles.statLabel}>Protective equipment</legend>
            {cfg.gear.map((g) => (
              <button key={g} type="button" className={styles.ghost} aria-pressed={worn[g]} onClick={() => toggle(g)}>
                {worn[g] ? '✓' : '✕'} {g}
              </button>
            ))}
          </fieldset>
          <button type="button" className={styles.run} onClick={scan} disabled={running} data-cursor="SCAN">
            {running ? 'Running YOLOv8…' : 'Run the scan'}
          </button>
          <div className={styles.stat} role="status">
            <span className={styles.statLabel}>Verdict</span>
            <span className={`${styles.statValue} ${done ? (missing.length ? styles.bad : styles.good) : ''}`}>
              {done ? (missing.length ? `Blocked · missing ${missing.join(', ')}` : 'Compliant · access granted') : running ? 'Analysing frame…' : 'Waiting for scan'}
            </span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>OCR · badge</span>
            <span className={`${styles.statValue} ${done ? styles.good : ''}`}>{done ? `${cfg.badge} ✓ matched` : '—'}</span>
          </div>
        </div>
      </div>
    </DemoPanel>
  );
}
