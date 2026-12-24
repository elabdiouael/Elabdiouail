'use client';

import { MINIMAP_CONFIG as MAP } from '@/config/minimap.config';
import { useText } from '@/hooks/useText';
import { useGameStore } from '@/store/useGameStore';
import { MapPlan } from '@/ui/HUD/MiniMap/MapPlan';
import styles from '@/ui/HUD/MiniMap/MiniMap.module.css';

const VISIBLE = new Set(['explore', 'tour']);

/** Always-on corner plan with the live visitor arrow; N opens the full map. */
export function MiniMap() {
  const { map } = useText();
  const phase = useGameStore((s) => s.phase);
  if (!VISIBLE.has(phase)) return null;
  return (
    <aside className={styles.corner} style={{ width: MAP.cornerWidth }} aria-label={map.title}>
      <MapPlan variant="corner" />
      <span className={styles.cornerHint}>
        {map.corner} <kbd>N</kbd>
      </span>
    </aside>
  );
}
