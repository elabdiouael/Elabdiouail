'use client';

import { useText } from '@/hooks/useText';
import { ModalShell } from '@/ui/Inspect/ModalShell';
import { useVideoAvailability } from '@/ui/Inspect/useVideoAvailability';
import { VideoPlayer } from '@/ui/Inspect/VideoPlayer';
import { ProjectPreview } from '@/portfolio2d/components/preview/ProjectPreview';
import styles from './Modal.module.css';
import playerStyles from './VideoPlayer.module.css';
import theater from './TheaterModal.module.css';

const IS_DEV = process.env.NODE_ENV !== 'production';

/** Full project breakdown with the real demo video (or a coming-soon card until the MP4 exists). */
export function TheaterModal({ exhibit }) {
  const { inspect } = useText();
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
              {status !== 'checking' && <ProjectPreview project={exhibit} active />}
              <p className={`${playerStyles.placeholder} ${status === 'checking' ? '' : playerStyles.caption}`}>
                {status === 'checking' ? inspect.demoLoading : (
                  <span>
                    {inspect.demoSoon}
                    {IS_DEV && <><br />Drop <code>{file}</code> in <code>/public/assets/videos/</code> to play it here.</>}
                  </span>
                )}
              </p>
            </div>
          )}
        </div>
        <div>
          <p className={styles.lead}>{exhibit.subtitle}</p>
          <span className={styles.sectionLabel}>{inspect.highlights}</span>
          <ul className={styles.list}>
            {exhibit.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <span className={styles.sectionLabel}>{inspect.stack}</span>
          <ul className={styles.tags} aria-label={inspect.stack}>
            {exhibit.techStack.map((t) => <li key={t} className={styles.tag}>{t}</li>)}
          </ul>
          <div className={styles.actions}>
            {exhibit.liveUrl && <a className={styles.button} href={exhibit.liveUrl} target="_blank" rel="noopener noreferrer">{inspect.live}</a>}
            {exhibit.githubUrl && <a className={styles.buttonGhost} href={exhibit.githubUrl} target="_blank" rel="noopener noreferrer">{inspect.code}</a>}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
