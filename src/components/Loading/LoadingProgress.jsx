'use client';

import { useProgress } from '@react-three/drei';
import styles from './LoadingProgress.module.css';

/** Turns '/assets/models/potted_plant_02.glb' into 'potted plant 02'. */
function prettyAssetName(url) {
  if (!url) return '';
  const file = url.split('/').pop().split('?')[0];
  return file.replace(/\.(glb|gltf|hdr|jpg|png|webp)$/i, '').replace(/_/g, ' ');
}

function assetKind(url = '') {
  if (/\.hdr$/i.test(url)) return 'Daylight HDRI';
  if (/\.glb$/i.test(url)) return 'Scanned model';
  if (/\.(jpg|png|webp)$/i.test(url)) return 'PBR texture';
  return 'Asset';
}

/**
 * Real asset streaming progress from THREE.DefaultLoadingManager (HDRI, .glb,
 * 2K PBR maps): percentage, file counter and the item currently streaming.
 */
export function LoadingProgress() {
  const { active, progress, loaded, total, item } = useProgress();
  const percent = active ? Math.round(progress) : 100;

  return (
    <div className={styles.wrap} aria-live="polite">
      <div className={styles.meta}>
        <span>{active ? 'Preparing the residence' : 'Residence ready'}</span>
        <span className={styles.percent}>{percent}%</span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label="Asset loading progress"
      >
        <div className={styles.fill} style={{ transform: `scaleX(${percent / 100})` }} />
      </div>
      <div className={styles.detail}>
        {active ? (
          <>
            <span className={styles.kind}>{assetKind(item)}</span>
            <span className={styles.item}>{prettyAssetName(item)}</span>
            <span className={styles.count}>
              {loaded}/{total}
            </span>
          </>
        ) : (
          <span className={styles.kind}>HDRI · PBR textures · scanned models loaded</span>
        )}
      </div>
    </div>
  );
}
