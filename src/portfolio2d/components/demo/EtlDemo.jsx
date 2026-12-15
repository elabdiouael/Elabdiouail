'use client';

import { useEffect, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { RangeControl } from '@/portfolio2d/components/model3d/controls/RangeControl';
import { setStageTint } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { DemoPanel } from '@/portfolio2d/components/demo/DemoPanel';
import { useTicker } from '@/portfolio2d/components/demo/useTicker';
import styles from '@/portfolio2d/components/demo/Demo.module.css';
import etl from '@/portfolio2d/components/demo/EtlDemo.module.css';

const cfg = PORTFOLIO2D_CONFIG.demos.etl;
const fmt = new Intl.NumberFormat('en-US');
const mad = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

/** KyntusOS: push a volume of dirty rows through Extract → Validate → Reconcile → Bill. */
export function EtlDemo({ title, note }) {
  const [rows, setRows] = useState(cfg.rows.initial);
  const [dirty, setDirty] = useState(cfg.dirty.initial);
  const [ran, setRan] = useState(null);
  const { t, running, start } = useTicker(cfg.msPerStage * cfg.stages.length);

  const run = () => {
    setRan({ rows, dirty });
    setStageTint(PORTFOLIO2D_CONFIG.personas.analyst.color, 0.45);
    start();
  };
  const job = ran ?? { rows, dirty };
  const done = ran && !running && t >= 1;
  useEffect(() => {
    if (done) setStageTint(PORTFOLIO2D_CONFIG.personas.artisan.color, 0.5);
  }, [done]);

  const stageAt = t * cfg.stages.length;
  const read = Math.round(job.rows * Math.min(1, stageAt));
  const rejected = Math.round(job.rows * (job.dirty / 100) * Math.min(1, Math.max(0, stageAt - 1)));
  const valid = job.rows - Math.round(job.rows * (job.dirty / 100));
  const reconciled = Math.round(valid * Math.min(1, Math.max(0, stageAt - 2)));
  const billed = Math.min(1, Math.max(0, stageAt - 3));

  return (
    <DemoPanel title={title} note={note}>
      <div className={styles.controls}>
        <RangeControl label="Rows in the export" {...cfg.rows} value={rows} onChange={setRows} format={(v) => fmt.format(v)} />
        <RangeControl label="Dirty data" {...cfg.dirty} value={dirty} onChange={setDirty} format={(v) => `${v}%`} />
      </div>
      <ol className={etl.stages}>
        {cfg.stages.map((s, i) => {
          const p = Math.min(1, Math.max(0, stageAt - i));
          return (
            <li key={s} className={etl.stage} data-state={p >= 1 ? 'done' : p > 0 ? 'run' : 'idle'}>
              <span className={etl.stageName}>{String(i + 1).padStart(2, '0')} {s}</span>
              <span className={etl.bar}><span style={{ transform: `scaleX(${p})` }} /></span>
            </li>
          );
        })}
      </ol>
      <div className={styles.stats}>
        <Stat label="Rows read" value={fmt.format(read)} />
        <Stat label="Rejected" value={fmt.format(rejected)} tone={rejected ? 'bad' : ''} />
        <Stat label="Reconciled" value={fmt.format(reconciled)} tone={reconciled ? 'good' : ''} />
        <Stat label="Invoices" value={fmt.format(Math.round((valid / cfg.rowsPerInvoice) * billed))} />
        <Stat label="Billed (MAD)" value={mad.format(valid * cfg.madPerRow * billed)} tone={billed >= 1 ? 'good' : ''} />
      </div>
      <div className={styles.row}>
        <button type="button" className={styles.run} onClick={run} disabled={running} data-cursor="RUN">
          {running ? 'Processing…' : done ? 'Run again' : 'Run the pipeline'}
        </button>
        {done && <span className={`${etl.done} ${styles.good}`} role="status">{fmt.format(job.rows)} rows billed in one pass.</span>}
      </div>
    </DemoPanel>
  );
}

function Stat({ label, value, tone }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statLabel}>{label}</span>
      <span className={`${styles.statValue} ${tone ? styles[tone] : ''}`}>{value}</span>
    </div>
  );
}
