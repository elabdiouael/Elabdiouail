'use client';

import { useRef } from 'react';
import { PROFILE, TIMELINE } from '@/data/cv';
import { CvDownload } from '@/ui/Inspect/CvDownload';
import { CopyIcon, GithubIcon, LinkedinIcon } from '../components/icons';
import { KineticText } from '../components/KineticText';
import { usePortfolio } from '../context';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ZelligeFrieze } from '../zellige/ZelligeFrieze';
import { ContactForm } from './ContactForm';
import { PortalCard } from './PortalCard';
import motion from '../components/motion.module.css';
import ui from './section.module.css';
import styles from './CvContactSection.module.css';

const RECENT = [...TIMELINE].reverse().slice(0, 4);

/** CV studio (structured preview + download) and contact telemetry, closed by the museum portal. */
export function CvContactSection({ hasWebGL }) {
  const ref = useRef(null);
  const { notify } = usePortfolio();
  useScrollReveal(ref);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      notify(`Copied ${PROFILE.email}`);
    } catch {
      notify('Copy blocked by the browser — select the address instead');
    }
  };

  return (
    <section id="contact" ref={ref} className={ui.section} aria-labelledby="p2-contact-title">
      <div className={`${ui.inner} ${motion.reveal}`} data-reveal>
        <header className={ui.head}>
          <div>
            <span className={ui.index} data-stagger><KineticText mode="decode" text="06 // CV & CONTACT" /></span>
            <h2 id="p2-contact-title" className={ui.title} data-stagger>Let&apos;s build something solid.</h2>
            <p className={ui.lead} data-stagger>{PROFILE.availability}</p>
          </div>
        </header>
        <div className={styles.grid}>
          <article className={`${ui.card} ${styles.cv}`} data-stagger aria-labelledby="p2-cv-title">
            <h3 id="p2-cv-title" className={styles.cardTitle}>{PROFILE.name}</h3>
            <p className={styles.cvRole}>{PROFILE.title} · {PROFILE.location}</p>
            <ol className={styles.cvList}>
              {RECENT.map((e) => (
                <li key={e.id}><span>{e.period}</span><strong>{e.role}</strong><em>{e.org}</em></li>
              ))}
            </ol>
            <div className={styles.cvActions}><CvDownload /></div>
          </article>
          <article className={`${ui.card} ${styles.contact}`} data-stagger aria-labelledby="p2-mail-title">
            <h3 id="p2-mail-title" className={styles.cardTitle}>Write to me</h3>
            <div className={styles.telemetry}>
              <button type="button" className={styles.copy} onClick={copy} data-cursor="COPY">
                <span>{PROFILE.email}</span><CopyIcon />
              </button>
              <a className={styles.social} href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer"><GithubIcon /> GitHub</a>
              <a className={styles.social} href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer"><LinkedinIcon /> LinkedIn</a>
            </div>
            <ContactForm />
          </article>
        </div>
      </div>
      <div className={styles.frieze}><ZelligeFrieze /></div>
      <div className={ui.inner}><PortalCard hasWebGL={hasWebGL} /></div>
      <footer className={styles.footer}>
        <span>© {PROFILE.name}</span>
        <span>Same data, same light — the 2D twin of the 3D museum.</span>
      </footer>
    </section>
  );
}
