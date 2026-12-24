'use client';

import { useState } from 'react';
import { PROFILE } from '@/data/cv';
import { fillIn } from '@/data/ui';
import { useText } from '@/hooks/useText';
import { composeLetter, letterMailto } from '@/lib/robot/letter';
import { useRobotStore } from '@/store/useRobotStore';
import styles from './SentView.module.css';
import tile from './tile.module.css';

/** What happened to the letter: delivered, or how the visitor can send it themselves. */
export function SentView() {
  const { robot } = useText();
  const delivery = useRobotStore((s) => s.delivery);
  const letter = useRobotStore((s) => s.letter);
  const service = useRobotStore((s) => s.service);
  const { setView } = useRobotStore.getState();
  const [copied, setCopied] = useState(false);

  if (delivery === 'delivered') {
    return (
      <div className={styles.sent} role="status">
        <h3 className={styles.title}>{robot.sentTitle}</h3>
        <p>{fillIn(robot.sentText, { email: letter.email })}</p>
        <button type="button" className={tile.plain} data-autofocus onClick={() => setView('chat')}>{robot.back}</button>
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
      <h3 className={styles.title}>{robot.unsentTitle}</h3>
      <p>{fillIn(robot.unsentText, { email: PROFILE.email })}</p>
      <div className={styles.row}>
        <a className={tile.emerald} data-autofocus href={letterMailto(full)}>{robot.mail}</a>
        <button type="button" className={tile.plain} onClick={copy}>{copied ? robot.copied : robot.copy}</button>
      </div>
      <button type="button" className={tile.plain} onClick={() => setView('letter')}>{robot.edit}</button>
    </div>
  );
}
