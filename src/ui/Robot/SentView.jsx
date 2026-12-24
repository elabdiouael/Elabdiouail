'use client';

import { useState } from 'react';
import { PROFILE } from '@/data/cv';
import { ROBOT_NAME } from '@/data/robot/persona';
import { composeLetter, letterMailto } from '@/lib/robot/letter';
import { useRobotStore } from '@/store/useRobotStore';
import styles from './SentView.module.css';
import tile from './tile.module.css';

/** What happened to the letter: delivered, or how the visitor can send it themselves. */
export function SentView() {
  const delivery = useRobotStore((s) => s.delivery);
  const letter = useRobotStore((s) => s.letter);
  const service = useRobotStore((s) => s.service);
  const { setView } = useRobotStore.getState();
  const [copied, setCopied] = useState(false);

  if (delivery === 'delivered') {
    return (
      <div className={styles.sent} role="status">
        <h3 className={styles.title}>Your letter is on its way.</h3>
        <p>{ROBOT_NAME} has sent it to Ouael&apos;s inbox. His answer will come to {letter.email}.</p>
        <button type="button" className={tile.plain} data-autofocus onClick={() => setView('chat')}>Back to {ROBOT_NAME}</button>
      </div>
    );
  }

  const full = { ...letter, service };
  const copy = async () => {
    const { subject, body } = composeLetter(full);
    const done = await navigator.clipboard.writeText(`${subject}\n\n${body}`).then(() => true, () => false);
    setCopied(done);
  };
  return (
    <div className={styles.sent} role="status">
      <h3 className={styles.title}>Your letter still has to be sent.</h3>
      <p>{ROBOT_NAME} could not reach Ouael&apos;s inbox from here. Open the letter in your mail app and press send there. The address is {PROFILE.email}.</p>
      <div className={styles.row}>
        <a className={tile.emerald} data-autofocus href={letterMailto(full)}>Open in my mail app</a>
        <button type="button" className={tile.plain} onClick={copy}>{copied ? 'Letter copied' : 'Copy the letter'}</button>
      </div>
      <button type="button" className={tile.plain} onClick={() => setView('letter')}>Edit the letter</button>
    </div>
  );
}
