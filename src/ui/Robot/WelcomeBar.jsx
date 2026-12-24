'use client';

import { useEffect, useRef } from 'react';
import { ROBOT } from '@/config/robot.config';
import { LINES } from '@/data/robot/lines';
import { ROUTES } from '@/data/robot/routes';
import { useText } from '@/hooks/useText';
import { leadTo } from '@/lib/robot/lead';
import { useGameStore } from '@/store/useGameStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useRobotStore } from '@/store/useRobotStore';
import { AskForm } from './AskForm';
import { askZelli } from './askZelli';
import { closeDialog } from './closeDialog';
import { RobotIcon } from './RobotIcon';
import tile from './tile.module.css';
import { trapTab } from './trapTab';
import styles from './WelcomeBar.module.css';

const goThere = (text) => askZelli(text, { wish: true });

/**
 * Zelli in the middle of the room, and its question below: work, the museum and the career,
 * the projects, or anywhere you say. Each answer makes it lead the way (or hand over a sheet).
 */
export function WelcomeBar() {
  const { robot, welcome } = useText();
  const { welcome: lines } = LINES[useLanguageStore((s) => s.language)];
  const soundOn = useGameStore((s) => s.soundOn);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const bar = useRef(null);
  useEffect(() => bar.current.focus({ preventScroll: true }), []);

  const alone = () => {
    closeDialog();
    useRobotStore.getState().say(lines.aloneLine);
  };
  const choices = [
    ['site', lines.work, () => useRobotStore.getState().setView('services')],
    ['walk', lines.career, () => leadTo(ROUTES.career)],
    ['code', lines.projects, () => leadTo(ROUTES.projects)],
  ];

  return (
    <div className={styles.stage} onMouseDown={(e) => e.target === e.currentTarget && closeDialog()}>
      <section ref={bar} id="zelli-welcome" className={styles.bar} role="dialog" aria-modal="true" aria-label={robot.dialog} tabIndex={-1} onKeyDown={trapTab}>
        <p className={styles.question}>
          {lines.ask.split(' ').map((word, i) => (
            <span key={`${i}-${word}`} style={{ animationDelay: `${i * ROBOT.welcome.wordMs}ms` }}>{word} </span>
          ))}
        </p>
        <div className={styles.choices}>
          {choices.map(([icon, label, go]) => (
            <button key={icon} type="button" className={`${tile.blue} ${styles.choice}`} onClick={go}>
              <RobotIcon name={icon} size={24} />
              {label}
            </button>
          ))}
        </div>
        <div className={styles.foot}>
          <AskForm onAsk={goThere} label={welcome.typeLabel} placeholder={welcome.type} className={styles.field} />
          <button type="button" className={`${tile.plain} ${styles.sound}`} aria-pressed={soundOn} onClick={toggleSound} title={welcome.sound}>
            <RobotIcon name="sound" />
            <span>{welcome.sound}</span>
          </button>
          <button type="button" className={styles.alone} onClick={alone}>{lines.alone}</button>
        </div>
      </section>
    </div>
  );
}
