'use client';

import { useRef, useState } from 'react';
import { PROFILE } from '@/data/cv';
import { ArrowRightIcon, CopyIcon, GithubIcon, LinkedinIcon } from '@/portfolio2d/components/brand/icons';
import { CvLink } from '@/portfolio2d/components/button/CvLink';
import { LiveClock } from '@/portfolio2d/components/brand/LiveClock';
import { Magnetic } from '@/portfolio2d/components/button/Magnetic';
import { usePortfolio } from '@/portfolio2d/context';
import { Marquee } from '@/portfolio2d/components/animation/Marquee';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import { ContactForm } from '@/portfolio2d/components/form/ContactForm';
import { FaqList } from '@/portfolio2d/components/faq/FaqList';
import { PortalOrb } from '@/portfolio2d/components/button/PortalOrb';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/ContactSection.module.css';

const SHOUT = ["Let's build", 'something solid', 'and alive'];

/** Finale: shouting marquee, copy-to-clipboard email, socials, the form, the museum portal and the footer. */
export function ContactSection({ hasWebGL }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  const { notify, draft } = usePortfolio();
  useSectionMotion(ref);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      notify(`Copied ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      notify('Copy blocked by the browser — select the address instead');
    }
  };

  return (
    <section id="contact" ref={ref} className={styles.contact} aria-labelledby="p2-contact-title">
      <h2 id="p2-contact-title" className={styles.srOnly}>Contact</h2>
      <Marquee className={styles.shout} items={SHOUT} renderItem={(s) => <><span className={styles.shoutText}>{s}</span><span className={styles.shoutStar} aria-hidden="true">✦</span></>} />
      <div className={`${ui.inner} ${styles.grid}`}>
        <div className={styles.left}>
          <span className={ui.index} data-fade>10 — In sync</span>
          <button type="button" className={styles.email} onClick={copy} data-cursor="COPY" data-fade>
            <span className={styles.emailText}>{copied ? 'Copied to clipboard' : PROFILE.email}</span>
            <CopyIcon size={22} />
          </button>
          <p className={ui.lead} data-fade>{PROFILE.availability}. I usually answer within a day.</p>
          <ul className={styles.socials}>
            <li data-fade><a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer"><GithubIcon size={20} /> GitHub <ArrowRightIcon /></a></li>
            <li data-fade="0.08"><a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer"><LinkedinIcon size={20} /> LinkedIn <ArrowRightIcon /></a></li>
            <li data-fade="0.16"><CvLink className={styles.cv} /></li>
          </ul>
        </div>
        <div className={`${ui.card} ${styles.formCard}`} data-fade="0.1">
          <h3 className={styles.formTitle}>Write to me</h3>
          <ContactForm key={draft?.id ?? 'blank'} initialSubject={draft?.subject} />
        </div>
      </div>
      <div className={`${ui.inner} ${styles.faq}`}>
        <h3 className={styles.formTitle} data-fade>Questions people ask</h3>
        <div data-fade><FaqList /></div>
      </div>
      {hasWebGL && <PortalOrb />}
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span>{PROFILE.location} · <LiveClock /></span>
        <Magnetic>
          <button type="button" className={styles.top} onClick={() => scrollToTarget(0)} data-cursor="TOP">Back to top ↑</button>
        </Magnetic>
      </footer>
    </section>
  );
}
