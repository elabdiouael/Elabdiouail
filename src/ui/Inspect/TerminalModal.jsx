'use client';

import { PLAYER_CONFIG } from '@/config/player.config';
import { PROFILE, TIMELINE } from '@/data/cv';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { requestTeleport } from '@/lib/teleport';
import { useGameStore } from '@/store/useGameStore';
import { CvDownload } from '@/ui/Inspect/CvDownload';
import { ModalShell } from '@/ui/Inspect/ModalShell';
import styles from './Modal.module.css';
import own from './TerminalModal.module.css';

/** Reception Visitor Terminal: quick room teleport, CV overview and contact links. */
export function TerminalModal({ exhibit }) {
  const closeInspect = useGameStore((s) => s.closeInspect);
  const openClassicView = useGameStore((s) => s.openClassicView);

  const go = (key) => {
    requestTeleport(key);
    closeInspect();
    requestGalleryPointerLock();
  };

  return (
    <ModalShell labelId="terminal-title" eyebrow="Visitor Terminal" title={`Welcome — ${PROFILE.name}`} accent={exhibit.accentColor}>
      <p className={styles.lead}>{PROFILE.title} · {PROFILE.location}</p>
      <span className={styles.sectionLabel}>Go to a room</span>
      <div className={own.rooms}>
        {Object.entries(PLAYER_CONFIG.teleports).map(([key, room]) => (
          <button key={key} type="button" className={own.room} onClick={() => go(key)}>
            <span className={own.roomLabel}>{room.label}</span>
            <span className={own.roomHint}>Walk there instantly</span>
          </button>
        ))}
      </div>
      <span className={styles.sectionLabel}>CV overview</span>
      <ul className={styles.list}>
        {[...TIMELINE].reverse().map((t) => (
          <li key={t.id}>
            <strong>{t.period}</strong> — {t.role}, {t.org}
          </li>
        ))}
      </ul>
      <CvDownload />
      <button type="button" className={own.portfolioLink} onClick={openClassicView}>
        Open the 2D Architectural Portfolio →
      </button>
    </ModalShell>
  );
}
