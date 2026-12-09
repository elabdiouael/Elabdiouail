'use client';

import { useProgress } from '@react-three/drei';
import { useGameStore } from '@/store/useGameStore';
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
  const sceneReady = useGameStore((s) => s.sceneReady);
  // Before the 3D chunk boots, nothing is queued yet: never show a false 100%.
  const booting = !active && total === 0 && !sceneReady;
  const compiling = !active && !booting && !sceneReady;
  const percent = sceneReady ? 100 : booting ? 0 : Math.min(99, Math.round(active ? progress : 100));
  const label = sceneReady
    ? 'Residence ready'
    : compiling
      ? 'Lighting the residence'
      : 'Preparing the residence';

  return (
    <div className={styles.wrap} aria-live="polite">
      <div className={styles.meta}>
        <span>{label}</span>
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
          <span className={styles.kind}>
            {sceneReady
              ? 'HDRI · PBR textures · scanned models loaded'
              : compiling
                ? 'Compiling materials & baking sun shadows…'
                : 'Starting the 3D engine…'}
          </span>
        )}
      </div>
    </div>
  );
}
