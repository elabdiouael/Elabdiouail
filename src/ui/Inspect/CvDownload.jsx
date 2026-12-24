'use client';

import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { PROFILE } from '@/data/cv';
import { useText } from '@/hooks/useText';
import { useFileExists } from '@/ui/Inspect/useFileExists';
import styles from './Modal.module.css';

/** "Download Full CV (PDF)" + contact links; explains where to drop cv.pdf if it is missing. */
export function CvDownload() {
  const { inspect } = useText();
  const { pdfUrl } = INTERACTION_CONFIG.cv;
  const exists = useFileExists(pdfUrl);

  return (
    <>
      <div className={styles.actions}>
        {exists ? (
          <a className={styles.button} href={pdfUrl} download>{inspect.cv}</a>
        ) : (
          <button type="button" className={styles.button} disabled={exists === null} aria-describedby="cv-hint" onClick={() => window.open(`mailto:${PROFILE.email}?subject=CV%20request`)}>
            {exists === null ? inspect.cvChecking : inspect.cvAsk}
          </button>
        )}
        <a className={styles.buttonGhost} href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a className={styles.buttonGhost} href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
      {exists === false && (
        <p id="cv-hint" className={styles.hint}>
          {process.env.NODE_ENV !== 'production'
            ? <>The PDF isn&apos;t published yet — add it at <code>/public/cv/cv.pdf</code> to enable the download.</>
            : inspect.cvHint}
        </p>
      )}
    </>
  );
}
