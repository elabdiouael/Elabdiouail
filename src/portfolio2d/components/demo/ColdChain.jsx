'use client';

import { useEffect, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import styles from '@/portfolio2d/components/demo/Demo.module.css';
import rd from '@/portfolio2d/components/demo/RadarDemo.module.css';

const cfg = PORTFOLIO2D_CONFIG.demos.radar;
const [LOW, HIGH] = cfg.tempSafe;
const start = () => cfg.fridges.map((name, i) => ({ name, temp: 3.6 + i * 0.4 }));

/** RFID cold-chain telemetry: bag temperatures drift while visible; out of range = alert. */
export function ColdChain({ active }) {
  const [fridges, setFridges] = useState(start);

  useEffect(() => {
    if (!active) return undefined;
    const id = setInterval(() => {
      setFridges((list) => list.map((f, i) => ({ ...f, temp: Math.max(0, f.temp + (Math.random() - (i === 2 ? 0.35 : 0.5)) * cfg.drift) })));
    }, cfg.tickMs);
    return () => clearInterval(id);
  }, [active]);

  return (
    <div className={rd.chain}>
      {fridges.map((f, i) => {
        const bad = f.temp < LOW || f.temp > HIGH;
        return (
          <div key={f.name} className={styles.stat} data-alert={bad}>
            <span className={styles.statLabel}>{f.name}</span>
            <span className={`${styles.statValue} ${bad ? styles.bad : styles.good}`}>{f.temp.toFixed(1)}°C</span>
            {bad && (
              <button type="button" className={rd.fix} onClick={() => setFridges((l) => l.map((x, k) => (k === i ? { ...x, temp: 4 } : x)))}>
                Alert · cool it
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
