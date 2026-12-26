'use client';

import { useEffect, useRef } from 'react';
import { ROBOT } from '@/config/robot.config';
import { robotPose } from '@/lib/robot/robotPose';
import { useRobotStore } from '@/store/useRobotStore';
import { KhatamStar } from './KhatamStar';
import { SpokenWords } from './SpokenWords';
import { ZelligeFrame } from './ZelligeFrame';
import styles from './RobotBubble.module.css';

const { margin, seconds, wordSeconds, tail } = ROBOT.bubble;

/** Long lines stay long enough to be read. */
const secondsFor = (text) => Math.max(seconds, 2 + text.split(' ').length * wordSeconds);

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

/** Above the fez; next to the face where the window ends too soon; by its button (docked) when Zelli is out of view. */
function placeFor({ x, y, face, visible }, width, height, top) {
  if (!visible) return 'docked';
  if (y >= height + top) return 'above';
  const needed = face + width + margin;
  if (window.innerWidth - x >= needed) return 'right';
  return x >= needed ? 'left' : 'above';
}

/** Where the free space ends on the right at height `y`: the exhibit's card, when shown, takes the corner. */
function freeRight(y) {
  const card = document.getElementById('project-overlay');
  if (!card || card.getAttribute('aria-hidden') === 'true' || y > card.offsetTop + card.offsetHeight) return window.innerWidth;
  return card.offsetLeft;
}

/** Keeps the box with Zelli and inside the window, its stars rising from the head even at the edge. */
function follow(el, top) {
  const { screen } = robotPose;
  const { offsetWidth: width, offsetHeight: height } = el;
  const place = placeFor(screen, width, height, top);
  el.dataset.place = place;
  if (place === 'docked') {
    el.style.transform = '';
    return;
  }
  const beside = { left: screen.x - screen.face - width, right: screen.x + screen.face }[place];
  const y = Math.max(top, screen.y - (place === 'above' ? height : 0));
  const x = clamp(beside ?? screen.x - width / 2, margin, Math.max(margin, freeRight(y) - width - margin));
  el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  const reach = width / 2 - tail.inset;
  el.style.setProperty('--tail', `${clamp(screen.x - x - width / 2, -reach, reach).toFixed(1)}px`);
}

/** What Zelli says while walking: a zellige plaque that goes where its head goes, never above `top` (px). */
export function RobotBubble({ top }) {
  const bubble = useRobotStore((s) => s.bubble);
  const ref = useRef(null);

  useEffect(() => {
    if (!bubble) return undefined;
    const timer = setTimeout(() => useRobotStore.getState().hush(), secondsFor(bubble.text) * 1000);
    let raf = 0;
    const track = () => {
      if (ref.current) follow(ref.current, top);
      raf = requestAnimationFrame(track);
    };
    raf = requestAnimationFrame(track);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [bubble, top]);

  return (
    <div className={styles.live} aria-live="polite">
      {bubble && (
        <div ref={ref} key={bubble.id} className={styles.anchor}>
          <div className={styles.box}>
            <ZelligeFrame seconds={secondsFor(bubble.text)} />
            <p className={styles.plaque} dir="auto"><SpokenWords text={bubble.text} /></p>
          </div>
          <div className={styles.tail}>
            {tail.stars.map((size) => <KhatamStar key={size} size={size} />)}
          </div>
        </div>
      )}
    </div>
  );
}
