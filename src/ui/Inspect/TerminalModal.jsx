'use client';

import { PLAYER_CONFIG } from '@/config/player.config';
import { PROFILE, TIMELINE } from '@/data/cv';
import { ROOM_LABELS } from '@/data/robot/places';
import { useText } from '@/hooks/useText';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { requestTeleport } from '@/lib/teleport';
import { useGameStore } from '@/store/useGameStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { CvDownload } from '@/ui/Inspect/CvDownload';
import { ModalShell } from '@/ui/Inspect/ModalShell';
import styles from './Modal.module.css';
import own from './TerminalModal.module.css';

/** Reception Visitor Terminal: quick room teleport, CV overview and contact links. */
export function TerminalModal({ exhibit }) {
  const { inspect } = useText();
  const language = useLanguageStore((s) => s.language);
  const closeInspect = useGameStore((s) => s.closeInspect);
  const openClassicView = useGameStore((s) => s.openClassicView);

  const go = (key) => {
    requestTeleport(key);
    closeInspect();
    requestGalleryPointerLock();
  };

  return (
    <ModalShell labelId="terminal-title" eyebrow={inspect.terminal} title={inspect.welcome} accent={exhibit.accentColor}>
      <p className={styles.lead}>{PROFILE.name}, {PROFILE.title}, {PROFILE.location}</p>
      <span className={styles.sectionLabel}>{inspect.rooms}</span>
      <div className={own.rooms}>
        {Object.keys(PLAYER_CONFIG.teleports).map((key) => (
          <button key={key} type="button" className={own.room} onClick={() => go(key)}>
            <span className={own.roomLabel}>{ROOM_LABELS[key][language]}</span>
            <span className={own.roomHint}>{inspect.roomHint}</span>
          </button>
        ))}
      </div>
      <span className={styles.sectionLabel}>{inspect.overview}</span>
      <ul className={styles.list}>
        {[...TIMELINE].reverse().map((t) => (
          <li key={t.id}>
            <strong>{t.period}</strong> — {t.role}, {t.org}
          </li>
        ))}
      </ul>
      <CvDownload />
      <button type="button" className={own.portfolioLink} onClick={openClassicView}>
        {inspect.classic}
      </button>
    </ModalShell>
  );
}
