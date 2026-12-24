'use client';

import { useText } from '@/hooks/useText';
import { usePhotoStore } from '@/store/usePhotoStore';
import styles from './PhotoMode.module.css';

/** Architectural Photo Mode overlay: shutter (exports a PNG) + exit. The rest of the HUD is hidden. */
export function PhotoMode() {
  const { photo } = useText();
  const active = usePhotoStore((s) => s.active);
  const shotRequest = usePhotoStore((s) => s.shotRequest);
  const shoot = usePhotoStore((s) => s.shoot);
  const exit = usePhotoStore((s) => s.exit);
  if (!active) return null;

  return (
    <>
      {shotRequest > 0 && <div key={shotRequest} className={styles.flash} aria-hidden="true" />}
      <div className={styles.bar} role="toolbar" aria-label={photo.bar}>
        <span className={styles.hint}>{photo.hint}</span>
        <button type="button" className={styles.shutter} onClick={shoot} aria-label={photo.shoot} title={photo.shoot} />
        <button type="button" className={styles.exit} onClick={exit}>{photo.exit}</button>
      </div>
    </>
  );
}
