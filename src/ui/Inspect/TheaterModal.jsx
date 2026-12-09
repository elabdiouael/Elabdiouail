'use client';

import { ModalShell } from '@/ui/Inspect/ModalShell';
import { useVideoAvailability } from '@/ui/Inspect/useVideoAvailability';
import { VideoPlayer } from '@/ui/Inspect/VideoPlayer';
import styles from './Modal.module.css';
import playerStyles from './VideoPlayer.module.css';
import theater from './TheaterModal.module.css';

/** Full project breakdown with the real demo video (or a drop-in hint until the MP4 exists). */
export function TheaterModal({ exhibit }) {
  const status = useVideoAvailability(exhibit.videoUrl);
  const file = exhibit.videoUrl?.split('/').pop();

  return (
    <ModalShell labelId="theater-title" eyebrow={`${exhibit.year} · ${exhibit.role}`} title={exhibit.title} accent={exhibit.accentColor} wide>
      <div className={theater.layout}>
        <div>
          {status === 'ready' ? (
            <VideoPlayer src={exhibit.videoUrl} poster={exhibit.posterUrl} title={exhibit.title} />
          ) : (
            <div className={playerStyles.frame}>
              <p className={playerStyles.placeholder}>
                {status === 'checking' ? 'Loading demo…' : (
                  <span>
                    Demo video coming soon.<br />
                    Drop <code>{file}</code> in <code>/public/assets/videos/</code> to play it here.
                  </span>
                )}
              </p>
            </div>
          )}
        </div>
        <div>
          <p className={styles.lead}>{exhibit.subtitle}</p>
          <span className={styles.sectionLabel}>Highlights</span>
          <ul className={styles.list}>
            {exhibit.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <span className={styles.sectionLabel}>Tech stack</span>
          <ul className={styles.tags} aria-label="Technologies">
            {exhibit.techStack.map((t) => <li key={t} className={styles.tag}>{t}</li>)}
          </ul>
          <div className={styles.actions}>
            {exhibit.liveUrl && <a className={styles.button} href={exhibit.liveUrl} target="_blank" rel="noopener noreferrer">Open live demo</a>}
            {exhibit.githubUrl && <a className={styles.buttonGhost} href={exhibit.githubUrl} target="_blank" rel="noopener noreferrer">View code on GitHub</a>}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
