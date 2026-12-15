'use client';

import { useEffect, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { RangeControl } from '@/portfolio2d/components/model3d/controls/RangeControl';
import { setStageTint } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { DemoPanel } from '@/portfolio2d/components/demo/DemoPanel';
import { scoreContract } from '@/portfolio2d/components/demo/qualityScore';
import styles from '@/portfolio2d/components/demo/Demo.module.css';
import qs from '@/portfolio2d/components/demo/QualityDemo.module.css';

const { demos, personas } = PORTFOLIO2D_CONFIG;
const cfg = demos.quality;
const TONE = { penalty: 'bad', bonus: 'good', neutral: 'warn' };
const TINT = { penalty: personas.architect.color, bonus: personas.artisan.color, neutral: personas.analyst.color };
const COPY = { penalty: 'Penalty applied', bonus: 'Bonus earned', neutral: 'Within contract' };
const mad = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0, signDisplay: 'exceptZero' });
const R = 54;
const ARC = Math.PI * 1.5 * R;

/** K-Qualité: move the service indicators, watch the score, the money and the shards react. */
export function QualityDemo({ title, note, active }) {
  const [v, setV] = useState({ sla: cfg.sla.initial, incidents: cfg.incidents.initial, response: cfg.response.initial, value: cfg.value.initial });
  const res = scoreContract(v);
  const set = (k) => (n) => setV((o) => ({ ...o, [k]: n }));

  useEffect(() => {
    if (active) setStageTint(TINT[res.verdict], 0.55);
  }, [res.verdict, active]);

  return (
    <DemoPanel title={title} note={note}>
      <div className={qs.layout}>
        <figure className={qs.gauge} aria-label={`Score ${res.score} out of 100`}>
          <svg viewBox="0 0 140 140" aria-hidden="true">
            <circle cx="70" cy="70" r={R} className={qs.track} strokeDasharray={`${ARC} 999`} />
            <circle cx="70" cy="70" r={R} className={`${qs.fill} ${styles[TONE[res.verdict]]}`} strokeDasharray={`${(ARC * res.score) / 100} 999`} />
          </svg>
          <figcaption>
            <span className={qs.score}>{res.score}</span>
            <span className={`${qs.verdict} ${styles[TONE[res.verdict]]}`}>{COPY[res.verdict]}</span>
          </figcaption>
        </figure>
        <div className={styles.controls}>
          <RangeControl label="SLA met" {...cfg.sla} value={v.sla} onChange={set('sla')} format={(n) => `${n}%`} />
          <RangeControl label="Incidents / month" {...cfg.incidents} value={v.incidents} onChange={set('incidents')} />
          <RangeControl label="Avg. response" {...cfg.response} value={v.response} onChange={set('response')} format={(n) => `${n} h`} />
          <RangeControl label="Contract value" {...cfg.value} value={v.value} onChange={set('value')} format={(n) => `${n}k MAD`} />
        </div>
      </div>
      <div className={styles.stats}>
        <Part label="SLA" value={res.parts.sla} max={cfg.weights.sla} />
        <Part label="Incidents" value={res.parts.incidents} max={cfg.weights.incidents} />
        <Part label="Response" value={res.parts.response} max={cfg.weights.response} />
        <div className={styles.stat}>
          <span className={styles.statLabel}>{res.penaltyPct ? `Penalty ${res.penaltyPct.toFixed(1)}%` : res.bonusPct ? `Bonus ${res.bonusPct.toFixed(1)}%` : 'Adjustment'}</span>
          <span className={`${styles.statValue} ${styles[TONE[res.verdict]]}`}>{mad.format(res.amount)} MAD</span>
        </div>
      </div>
    </DemoPanel>
  );
}

function Part({ label, value, max }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue}>{value.toFixed(1)} <small className={qs.max}>/ {max}</small></span>
    </div>
  );
}
