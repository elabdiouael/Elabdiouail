'use client';

import { useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE } from '@/data/cv';
import { CheckIcon, MailIcon } from '@/portfolio2d/components/brand/icons';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/components/form/ContactForm.module.css';

const { contact } = PORTFOLIO2D_CONFIG;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { name: '', email: '', message: '' };

function validate(v) {
  const e = {};
  if (v.name.trim().length < contact.nameMin) e.name = 'Add your name so I know who is writing.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Use an email like name@company.com so I can reply.';
  if (v.message.trim().length < contact.messageMin) e.message = `Tell me a bit more: at least ${contact.messageMin} characters.`;
  return e;
}

/**
 * Contact form: validates on blur, clears an error as soon as it is fixed and
 * opens the visitor's mail app with a prefilled message (no backend needed).
 */
export function ContactForm({ initialSubject }) {
  const [values, setValues] = useState(() => (initialSubject ? { ...EMPTY, message: `About: ${initialSubject}\n\n` } : EMPTY));
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);
  const errors = validate(values);
  const show = (k) => touched[k] && errors[k];

  const field = (k) => ({
    id: `p2-${k}`,
    name: k,
    value: values[k],
    onChange: (e) => setValues((v) => ({ ...v, [k]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    'aria-invalid': Boolean(show(k)),
    'aria-describedby': show(k) ? `p2-${k}-err` : undefined,
  });

  const submit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length) {
      document.getElementById(`p2-${Object.keys(errors)[0]}`)?.focus();
      return;
    }
    const subject = encodeURIComponent(`${contact.subjectPrefix}${initialSubject ? `${initialSubject} — ` : ''}${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className={styles.sent} role="status">
        <span className={styles.sentIcon}><CheckIcon size={22} /></span>
        <p>Your mail app should open with the message ready. Just press send.</p>
        <button type="button" className={ui.link} onClick={() => { setSent(false); setValues(EMPTY); setTouched({}); }}>Write another message</button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      {['name', 'email'].map((k) => (
        <div key={k} className={styles.field}>
          <label htmlFor={`p2-${k}`}>{k === 'name' ? 'Name' : 'Email'}</label>
          <input {...field(k)} type={k === 'email' ? 'email' : 'text'} autoComplete={k} placeholder={k === 'email' ? 'name@company.com' : undefined} />
          {show(k) && <p id={`p2-${k}-err`} className={styles.error}>{errors[k]}</p>}
        </div>
      ))}
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="p2-message">Message</label>
        <textarea {...field('message')} rows={5} maxLength={contact.messageMax} />
        {show('message') && <p id="p2-message-err" className={styles.error}>{errors.message}</p>}
      </div>
      <button type="submit" data-bloom className={`${ui.btn} ${styles.submit}`}><MailIcon /> Send message</button>
    </form>
  );
}
