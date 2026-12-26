'use client';

import { useRef, useState } from 'react';
import { BOARDING } from '@/data/chapterContent';
import { PROFILE } from '@/data/cv';
import { ArrowRightIcon, CopyIcon, GithubIcon, LinkedinIcon } from '@/portfolio2d/components/brand/icons';
import { CvLink } from '@/portfolio2d/components/button/CvLink';
import { LiveClock } from '@/portfolio2d/components/brand/LiveClock';
import { Magnetic } from '@/portfolio2d/components/button/Magnetic';
import { LostStar } from '@/portfolio2d/components/star/LostStar';
import { usePortfolio } from '@/portfolio2d/context';
import { useFeelStore } from '@/portfolio2d/feel/feelStore';
import { useMotionPrefs } from '@/portfolio2d/hooks/useMotionPrefs';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import { ContactForm } from '@/portfolio2d/components/form/ContactForm';
import { FaqList } from '@/portfolio2d/components/faq/FaqList';
import { PortalOrb } from '@/portfolio2d/components/button/PortalOrb';
import { LivingText } from '@/portfolio2d/components/type/LivingText';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/ContactSection.module.css';

/** Home in sight: copy-to-clipboard email, socials, the form, the museum portal and the footer. */
export function ContactSection({ hasWebGL }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  const { notify, draft } = usePortfolio();
  const { coarse } = useMotionPrefs();
  useSectionMotion(ref);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      notify(`Copied ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      notify('Copy blocked by the browser. Select the address instead');
    }
  };

  return (
    <section id="contact" ref={ref} className={styles.contact} aria-labelledby="p2-contact-title">
      <div className={`${ui.inner} ${styles.intro}`}>
        <h2 id="p2-contact-title" className={ui.title} data-lay><LivingText>Tell me what you want to build</LivingText></h2>
      </div>
      <div className={`${ui.inner} ${styles.grid}`}>
        <div className={styles.left}>
          <button type="button" className={styles.email} onClick={copy} data-cursor="Copy">
            <span className={styles.emailText}>{copied ? 'Copied to clipboard' : PROFILE.email}</span>
            <CopyIcon size={22} />
          </button>
          <p className={ui.lead}>{PROFILE.availability}. I usually answer within a day.</p>
          <ul className={styles.socials}>
            <li><a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer"><GithubIcon size={20} /> GitHub <ArrowRightIcon /></a></li>
            <li><a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer"><LinkedinIcon size={20} /> LinkedIn <ArrowRightIcon /></a></li>
            <li><CvLink className={styles.cv} /></li>
          </ul>
        </div>
        <div className={`${ui.card} ${styles.formCard}`}>
          <h3 className={styles.formTitle}>Write to me</h3>
          <ContactForm key={draft?.id ?? 'blank'} initialSubject={draft?.subject} />
        </div>
      </div>
      <div className={`${ui.inner} ${styles.faq}`}>
        <div className={`${ui.card} ${styles.formCard}`}>
          <h3 className={styles.formTitle}>Questions people ask</h3>
          <FaqList />
        </div>
      </div>
      {hasWebGL && <PortalOrb />}
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span>{PROFILE.location}, <LiveClock /></span>
        <LostStar id="footer" />
        {coarse && <button type="button" className={styles.top} onClick={() => useFeelStore.getState().ask()}>{BOARDING.again}</button>}
        <Magnetic>
          <button type="button" className={styles.top} onClick={() => scrollToTarget(0)} data-cursor="Back up">Back to top</button>
        </Magnetic>
      </footer>
    </section>
  );
}
