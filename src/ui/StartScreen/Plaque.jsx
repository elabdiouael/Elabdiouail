'use client';

import { PROFILE } from '@/data/cv';
import { getExhibitById } from '@/data/exhibitRegistry';
import { useText } from '@/hooks/useText';
import { getDeviceProfile } from '@/lib/deviceProfile';
import { enterLandscape } from '@/lib/landscape';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import { useRobotStore } from '@/store/useRobotStore';
import { LoadingProgress } from '@/ui/Loading/LoadingProgress';
import { useSlowBoot } from '@/ui/Loading/useSlowBoot';
import { LanguageTiles } from './LanguageTiles';
import { SlowBootHelp } from './SlowBootHelp';
import styles from './Plaque.module.css';

/** The plaque in the middle of the wall: whose museum it is, the language to speak, how far it has loaded, and the ways in. */
export function Plaque({ isTouch }) {
  const { start } = useText();
  const ready = useGameStore((s) => s.sceneReady);
  const enterExplore = useGameStore((s) => s.enterExplore);
  const startTour = useGameStore((s) => s.startTour);
  const openClassicView = useGameStore((s) => s.openClassicView);
  const arrival = getExhibitById(useGameStore((s) => s.arrivalId));
  const slow = useSlowBoot(!ready);

  const enter = (go) => () => {
    if (isTouch) enterLandscape();
    // Coming in through the door, Zelli welcomes you first: the cursor stays free for its question.
    const welcomed = go === enterExplore && !arrival && useRobotStore.getState().expect();
    go();
    if (go === enterExplore && !welcomed) requestGalleryPointerLock();
  };

  return (
    <div className={styles.plaque}>
      <div className={styles.head}>
        <h1 className={styles.title}>{PROFILE.name}</h1>
        <p className={styles.role}>{PROFILE.title}</p>
        {arrival && <p className={styles.arrival}>{start.arriving} <strong>{arrival.title}</strong></p>}
      </div>

      <div className={styles.body}>
        <LanguageTiles />
        <LoadingProgress ready={ready} />
        {ready && (
          <div className={styles.actions}>
            <button type="button" id="btn-enter-gallery" className={styles.enter} onClick={enter(enterExplore)}>
              {start.enter}
            </button>
            <button type="button" id="btn-quick-tour" className={styles.tour} onClick={enter(() => startTour(0))}>
              {start.tour}
            </button>
          </div>
        )}
        {ready && getDeviceProfile().software && <p className={styles.slow}>{start.softwareGpu}</p>}
        {slow && <SlowBootHelp />}
        <button type="button" id="btn-start-classic-link" className={styles.classic} onClick={openClassicView}>
          {start.classic}
        </button>
      </div>
    </div>
  );
}
