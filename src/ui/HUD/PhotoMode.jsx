'use client';

import { usePhotoStore } from '@/store/usePhotoStore';
import styles from './PhotoMode.module.css';

/** Architectural Photo Mode overlay: shutter (exports a PNG) + exit. The rest of the HUD is hidden. */
export function PhotoMode() {
  const active = usePhotoStore((s) => s.active);
  const shotRequest = usePhotoStore((s) => s.shotRequest);
  const shoot = usePhotoStore((s) => s.shoot);
  const exit = usePhotoStore((s) => s.exit);
  if (!active) return null;

  return (
    <>
      {shotRequest > 0 && <div key={shotRequest} className={styles.flash} aria-hidden="true" />}
      <div className={styles.bar} role="toolbar" aria-label="Photo mode">
        <span className={styles.hint}>Frame your shot · P / Esc to exit</span>
        <button type="button" className={styles.shutter} onClick={shoot} aria-label="Take photo (saves a PNG)" title="Take photo" />
        <button type="button" className={styles.exit} onClick={exit}>Exit</button>
      </div>
    </>
  );
}
