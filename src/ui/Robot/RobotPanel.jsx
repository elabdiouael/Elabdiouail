'use client';

import { useEffect, useRef } from 'react';
import { ROBOT_NAME } from '@/data/robot/persona';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import { useRobotStore } from '@/store/useRobotStore';
import { ChatView } from './ChatView';
import { LetterSheet } from './LetterSheet';
import { PanelHeader } from './PanelHeader';
import styles from './RobotPanel.module.css';
import { SentView } from './SentView';
import { ServicePicker } from './ServicePicker';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([tabindex="-1"]), textarea, select';
const VIEWS = { chat: ChatView, services: ServicePicker, letter: LetterSheet, sent: SentView };

/** Leaves the dialog; a click is a user gesture, so walking resumes at once. */
function close() {
  const { phaseBeforeRobot, closeRobot } = useGameStore.getState();
  closeRobot();
  if (phaseBeforeRobot === 'explore') requestGalleryPointerLock();
}

/** Keeps Tab inside the dialog. */
function trapTab(e) {
  if (e.key !== 'Tab') return;
  const nodes = [...e.currentTarget.querySelectorAll(FOCUSABLE)];
  const edge = e.shiftKey ? nodes[0] : nodes[nodes.length - 1];
  if (document.activeElement !== edge) return;
  e.preventDefault();
  (e.shiftKey ? nodes[nodes.length - 1] : nodes[0]).focus();
}

/** The robot's dialog, docked beside it: ask, order a website, write a letter. Esc closes it. */
export function RobotPanel() {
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
    <div className={styles.stage} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <section ref={panel} className={styles.panel} role="dialog" aria-modal="true" aria-label={`Talk to ${ROBOT_NAME}`} tabIndex={-1} onKeyDown={trapTab}>
        <PanelHeader onClose={close} />
        <View />
      </section>
    </div>
  );
}
