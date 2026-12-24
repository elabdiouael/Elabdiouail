'use client';

import { useState } from 'react';
import { ROBOT } from '@/config/robot.config';
import { getService } from '@/data/robot/services';
import { letterErrors } from '@/lib/robot/letter';
import { useRobotStore } from '@/store/useRobotStore';
import { LetterField } from './LetterField';
import styles from './LetterSheet.module.css';
import { OrderOptions } from './OrderOptions';
import { RobotIcon } from './RobotIcon';
import tile from './tile.module.css';

const { nameMax, emailMax, messageMax } = ROBOT.letter;

/** The sheet of paper: a letter to Ouael, or an order when a website was chosen. */
export function LetterSheet() {
  const letter = useRobotStore((s) => s.letter);
  const service = getService(useRobotStore((s) => s.service));
  const sending = useRobotStore((s) => s.delivery) === 'sending';
  const { setLetter, send } = useRobotStore.getState();
  const [touched, setTouched] = useState({});
  const errors = letterErrors(letter);

  const field = (name, max) => ({
    name,
    value: letter[name],
    maxLength: max,
    error: touched[name] ? errors[name] : null,
    onChange: (e) => setLetter({ [name]: e.target.value }),
    onBlur: () => letter[name].trim() && setTouched((t) => ({ ...t, [name]: true })),
  });

  const fold = (e) => {
    e.preventDefault();
    const [first] = Object.keys(errors);
    setTouched({ name: true, email: true, message: true });
    if (first) return document.getElementById(`letter-${first}`)?.focus();
    return send();
  };

  return (
    <div className={styles.desk}>
      <form className={styles.sheet} data-sending={sending || undefined} onSubmit={fold} noValidate>
        <h3 className={styles.dear}>Dear Ouael,</h3>
        {service && <p className={styles.order}>I would like to order: <strong>{service.title}</strong></p>}
        <LetterField
          {...field('message', messageMax)}
          label={service ? 'What is it for?' : 'Your message'}
          rows={service ? 4 : 6}
          multiline
          autoFocusMark
        />
        {service && <OrderOptions service={service} letter={letter} onChange={setLetter} />}
        <LetterField {...field('name', nameMax)} label="Your name" autoComplete="name" />
        <LetterField {...field('email', emailMax)} label="Your email" type="email" autoComplete="email" inputMode="email" />
        {/* Honeypot for bots; hidden from people and assistive technology. */}
        <input className={styles.trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={letter.website} onChange={(e) => setLetter({ website: e.target.value })} />
        <button type="submit" className={`${tile.emerald} ${styles.send}`} disabled={sending}>
          <RobotIcon name="letter" />
          {sending ? 'Folding your letter' : service ? 'Send the order' : 'Send the letter'}
        </button>
      </form>
    </div>
  );
}
