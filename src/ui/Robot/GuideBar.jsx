'use client';

import { useEffect, useState } from 'react';
import { ROBOT } from '@/config/robot.config';
import { fillIn } from '@/data/ui';
import { useText } from '@/hooks/useText';
import { destinationName } from '@/lib/robot/destination';
import { guidePose } from '@/lib/robot/guidePose';
import { endGuide, jumpAhead, leadOn, toggleHand } from '@/lib/robot/lead';
import { currentStop, nextStop, useGuideStore } from '@/store/useGuideStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import styles from './GuideBar.module.css';
import { KhatamStar } from './KhatamStar';
import tile from './tile.module.css';

const METERS_MS = 250;

/** Whole meters still to walk, read from the 3D side now and then. */
function useMetersLeft() {
  const [meters, setMeters] = useState(null);
  useEffect(() => {
    const timer = setInterval(() => setMeters(guidePose.way ? Math.max(1, Math.round(guidePose.left)) : null), METERS_MS);
    return () => clearInterval(timer);
  }, []);
  return meters;
}

/** While Zelli leads: where to, how far, and what you can do. With a mouse the keys do it, as the cursor is in the museum. */
export function GuideBar({ isTouch }) {
  const stop = useGuideStore(currentStop);
  return stop ? <Bar stop={stop} isTouch={isTouch} /> : null;
}

function Bar({ stop, isTouch }) {
  const { guide } = useText();
  const language = useLanguageStore((s) => s.language);
  const next = useGuideStore(nextStop);
  const there = useGuideStore((s) => s.stage === 'there');
  const hand = useGuideStore((s) => s.hand);
  const count = useGuideStore((s) => s.stops.length);
  const index = useGuideStore((s) => s.index);
  const meters = useMetersLeft();
  const { keys } = ROBOT.guide;
  const words = isTouch ? guide.short : guide;
  const actions = there
    ? [[next ? fillIn(guide.next, { name: destinationName(next, language) }) : guide.finish, keys.next, leadOn, tile.emerald]]
    : [[hand ? words.release : words.hand, keys.hand, toggleHand, hand ? tile.emerald : tile.plain], [words.jump, keys.jump, jumpAhead, tile.plain]];
  const canStop = !there || Boolean(next);

  return (
    <aside id="zelli-guide" className={styles.bar} aria-label={guide.label}>
      <p className={styles.where}>
        <KhatamStar size={15} className={styles.star} />
        <strong>{destinationName(stop, language)}</strong>
        <span>{!there && meters ? fillIn(guide.meters, { n: meters }) : count > 1 && `${index + 1} / ${count}`}</span>
      </p>
      {canStop && isTouch && (
        <button type="button" className={styles.close} aria-label={guide.stop} onClick={() => endGuide()}>
          <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M2 2l10 10M12 2L2 12" />
          </svg>
        </button>
      )}
      {[...actions, ...(canStop && !isTouch ? [[guide.stop, keys.stop, () => endGuide(), tile.plain]] : [])].map(([label, [code], run, look]) => (
        <button key={code} type="button" className={`${look} ${styles.action}`} onClick={run}>
          <span>{label}</span>
          {!isTouch && <kbd>{code.slice(3)}</kbd>}
        </button>
      ))}
    </aside>
  );
}
