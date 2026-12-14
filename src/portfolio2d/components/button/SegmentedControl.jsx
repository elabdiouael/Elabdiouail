'use client';

import { useLayoutEffect, useRef } from 'react';
import styles from '@/portfolio2d/components/button/SegmentedControl.module.css';

/**
 * Radio-style segmented control with a sliding active pill (measured from the
 * active button, so labels of any width work). Arrow keys move the selection.
 */
export function SegmentedControl({ options, value, onChange, label, size = 'md' }) {
  const track = useRef(null);

  useLayoutEffect(() => {
    const el = track.current;
    const active = el?.querySelector('[aria-checked="true"]');
    if (!el || !active) return;
    el.style.setProperty('--pill-x', `${active.offsetLeft}px`);
    el.style.setProperty('--pill-w', `${active.offsetWidth}px`);
  }, [value, options]);

  const onKey = (e) => {
    const i = options.findIndex((o) => o.value === value);
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = options[(i + step + options.length) % options.length];
    onChange(next.value);
    track.current?.querySelector(`[data-value="${CSS.escape(String(next.value))}"]`)?.focus();
  };

  return (
    <div ref={track} className={styles.track} data-size={size} role="radiogroup" aria-label={label} onKeyDown={onKey}>
      <span className={styles.pill} aria-hidden="true" />
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            data-value={String(o.value)}
            className={styles.option}
            onClick={() => onChange(o.value)}
          >
            {o.icon}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
