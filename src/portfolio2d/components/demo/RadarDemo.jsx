'use client';

import { useEffect, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { RangeControl } from '@/portfolio2d/components/model3d/controls/RangeControl';
import { setStageTint } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { BLOOD_TYPES, DONORS, canReceive } from '@/portfolio2d/components/demo/bloodData';
import { ColdChain } from '@/portfolio2d/components/demo/ColdChain';
import { DemoPanel } from '@/portfolio2d/components/demo/DemoPanel';
import styles from '@/portfolio2d/components/demo/Demo.module.css';
import rd from '@/portfolio2d/components/demo/RadarDemo.module.css';

const { demos, personas } = PORTFOLIO2D_CONFIG;
const cfg = demos.radar;

/** DiagBlood: pick the patient's type and a radius; the radar lights compatible donors in range. */
export function RadarDemo({ title, note, active }) {
  const [type, setType] = useState('A+');
  const [radius, setRadius] = useState(cfg.radius.initial);
  const found = DONORS.filter((d) => canReceive(type, d.type) && d.km <= radius).sort((a, b) => a.km - b.km);

  useEffect(() => {
    if (active) setStageTint(found.length ? personas.artisan.color : personas.architect.color, 0.4);
  }, [found.length, active]);

  return (
    <DemoPanel title={title} note={note}>
      <div className={rd.layout}>
        <svg className={rd.radar} viewBox="-110 -110 220 220" role="img" aria-label={`${found.length} compatible donors within ${radius} km`}>
          {[0.25, 0.5, 0.75, 1].map((f) => <circle key={f} r={100 * f} className={rd.ring} />)}
          <circle r={(radius / cfg.maxKm) * 100} className={rd.range} />
          <g className={rd.sweep}><path d="M0 0 L100 0 A100 100 0 0 0 70.7 -70.7 Z" /></g>
          {DONORS.map((d) => {
            const ok = canReceive(type, d.type);
            const inRange = d.km <= radius;
            const r = (d.km / cfg.maxKm) * 100;
            return <circle key={d.id} cx={Math.cos(d.angle) * r} cy={Math.sin(d.angle) * r} r={ok && inRange ? 3.6 : 2.2} className={rd.dot} data-state={ok ? (inRange ? 'hit' : 'far') : 'no'} />;
          })}
          <circle r="4" className={rd.hospital} />
        </svg>
        <div className={rd.side}>
          <fieldset className={rd.types}>
            <legend className={styles.statLabel}>Patient blood type</legend>
            {BLOOD_TYPES.map((t) => (
              <button key={t} type="button" className={styles.ghost} aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>
            ))}
          </fieldset>
          <RangeControl label="Search radius" {...cfg.radius} value={radius} onChange={setRadius} format={(n) => `${n} km`} />
          <ul className={rd.list} aria-live="polite">
            {found.length === 0 && <li className={styles.bad}>No compatible donor in range — widen the radius.</li>}
            {found.slice(0, cfg.listSize).map((d) => (
              <li key={d.id}>
                <span>{d.id} · <b className={styles.good}>{d.type}</b></span>
                <span>{d.km.toFixed(1)} km · {Math.round(d.km / cfg.kmPerMin)} min</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ColdChain active={active} />
    </DemoPanel>
  );
}
