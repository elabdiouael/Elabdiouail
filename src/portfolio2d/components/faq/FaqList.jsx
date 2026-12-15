'use client';

import { useId, useState } from 'react';
import { FAQ } from '@/data/chapterContent';
import { PlusIcon } from '@/portfolio2d/components/brand/icons';
import styles from '@/portfolio2d/components/faq/FaqList.module.css';

/** Accordion of questions: one open at a time, keyboard and screen-reader friendly. */
export function FaqList() {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <div className={styles.list}>
      {FAQ.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q} className={styles.item} data-open={on}>
            <h4>
              <button type="button" className={styles.q} aria-expanded={on} aria-controls={`${base}-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                {f.q}
                <PlusIcon size={18} />
              </button>
            </h4>
            <div id={`${base}-${i}`} className={styles.a} role="region" hidden={!on}>
              <p>{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
