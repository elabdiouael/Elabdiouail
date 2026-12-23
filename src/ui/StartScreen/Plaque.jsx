'use client';

import { PROFILE } from '@/data/cv';
import { SOFTWARE_GPU_TIP } from '@/data/museumNotice';
import { getExhibitById } from '@/data/exhibitRegistry';
import { getDeviceProfile } from '@/lib/deviceProfile';
import { enterLandscape } from '@/lib/landscape';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import { LoadingProgress } from '@/ui/Loading/LoadingProgress';
import { useSlowBoot } from '@/ui/Loading/useSlowBoot';
import { SlowBootHelp } from './SlowBootHelp';
import styles from './Plaque.module.css';

/** The arched plaque: whose museum it is, how far it has loaded, and the ways in. */
export function Plaque({ ref, isTouch }) {
  const ready = useGameStore((s) => s.sceneReady);
  const enterExplore = useGameStore((s) => s.enterExplore);
  const startTour = useGameStore((s) => s.startTour);
  const openClassicView = useGameStore((s) => s.openClassicView);
  const arrival = getExhibitById(useGameStore((s) => s.arrivalId));
  const slow = useSlowBoot(!ready);

  const enter = (go) => () => {
    if (isTouch) enterLandscape();
    go();
    if (go === enterExplore) requestGalleryPointerLock();
  };

  return (
    <div ref={ref} className={styles.plaque}>
      <div className={styles.head}>
        <h1 className={styles.title}>{PROFILE.name}</h1>
        <p className={styles.role}>{PROFILE.title}</p>
        {arrival && <p className={styles.arrival}>Arriving in front of <strong>{arrival.title}</strong></p>}
      </div>

      <div className={styles.body}>
        <LoadingProgress ready={ready} />
        {ready && (
          <div className={styles.actions}>
            <button type="button" id="btn-enter-gallery" className={styles.enter} onClick={enter(enterExplore)}>
              Enter the museum
            </button>
            <button type="button" id="btn-quick-tour" className={styles.tour} onClick={enter(() => startTour(0))}>
              Take the guided tour
            </button>
          </div>
        )}
        {ready && getDeviceProfile().software && <p className={styles.slow}>{SOFTWARE_GPU_TIP}</p>}
        {slow && <SlowBootHelp />}
        <button type="button" id="btn-start-classic-link" className={styles.classic} onClick={openClassicView}>
          Open the 2D portfolio
        </button>
      </div>
    </div>
  );
}
