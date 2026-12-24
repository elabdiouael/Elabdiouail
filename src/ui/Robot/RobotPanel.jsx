'use client';

import { useEffect, useRef } from 'react';
import { useText } from '@/hooks/useText';
import { useRobotStore } from '@/store/useRobotStore';
import { ChatView } from './ChatView';
import { closeDialog } from './closeDialog';
import { LetterSheet } from './LetterSheet';
import { PanelHeader } from './PanelHeader';
import styles from './RobotPanel.module.css';
import { SentView } from './SentView';
import { ServicePicker } from './ServicePicker';
import { trapTab } from './trapTab';

const VIEWS = { chat: ChatView, services: ServicePicker, letter: LetterSheet, sent: SentView };

/** The robot's dialog, docked beside it: ask, order a website, write a letter. Esc closes it. */
export function RobotPanel() {
  const { robot } = useText();
  const panel = useRef(null);
  const view = useRobotStore((s) => s.view);
  const View = VIEWS[view];

  useEffect(() => {
    const previous = document.activeElement;
    return () => previous?.isConnected && previous.focus?.();
  }, []);
  // Every view starts at its first field; on touch screens that would open the keyboard.
  useEffect(() => {
    const touch = window.matchMedia('(pointer: coarse)').matches;
    (touch ? panel.current : panel.current.querySelector('[data-autofocus]') || panel.current).focus({ preventScroll: true });
  }, [view]);

  return (
    <div className={styles.stage} onMouseDown={(e) => e.target === e.currentTarget && closeDialog()}>
      <section ref={panel} className={styles.panel} role="dialog" aria-modal="true" aria-label={robot.dialog} tabIndex={-1} onKeyDown={trapTab}>
        <PanelHeader onClose={closeDialog} />
        <View />
      </section>
    </div>
  );
}
