'use client';

import styles from '@/ui/HUD/MiniMap/MiniMap.module.css';

/** One exhibit on the plan; a keyboard-focusable teleport target when `onPick` is set. */
export function MapPin({ exhibit, radius, color, active, onPick, onHover }) {
  const [x, , z] = exhibit.position;
  if (!onPick) return <circle cx={x} cy={z} r={radius} fill={color} className={styles.pin} />;

  const pick = () => onPick(exhibit.id);
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Teleport to ${exhibit.title}`}
      className={`${styles.pinButton} ${active ? styles.pinActive : ''}`}
      onClick={pick}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick())}
      onPointerEnter={() => onHover?.(exhibit.id)}
      onPointerLeave={() => onHover?.(null)}
      onFocus={() => onHover?.(exhibit.id)}
      onBlur={() => onHover?.(null)}
    >
      <circle cx={x} cy={z} r={radius * 2.2} className={styles.pinHalo} fill={color} />
      <circle cx={x} cy={z} r={radius} fill={color} className={styles.pin} />
    </g>
  );
}
