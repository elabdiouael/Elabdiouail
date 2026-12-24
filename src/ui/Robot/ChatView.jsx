'use client';

import { useEffect, useRef } from 'react';
import { ROOM_NAMES } from '@/data/robot/persona';
import { visitorPose } from '@/lib/visitorPose';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useRobotStore } from '@/store/useRobotStore';
import { AskForm } from './AskForm';
import { ChatMessage } from './ChatMessage';
import styles from './ChatView.module.css';
import { KhatamStar } from './KhatamStar';

const ask = (text) => useRobotStore.getState().ask(text, {
  place: ROOM_NAMES[zoneAt(visitorPose.x, visitorPose.z)],
  touch: window.matchMedia('(pointer: coarse)').matches,
});

/** Conversation with the robot: free questions in any language, each answer with one thing to do next. */
export function ChatView() {
  const messages = useRobotStore((s) => s.messages);
  const thinking = useRobotStore((s) => s.thinking);
  const log = useRef(null);
  const live = messages.some((m) => m.live);

  useEffect(() => {
    log.current.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  return (
    <>
      <div ref={log} className={styles.log} role="log" aria-label="Conversation" tabIndex={0}>
        {messages.map((m, i) => <ChatMessage key={m.id} message={m} isLast={i === messages.length - 1 && !thinking} onAsk={ask} />)}
        {thinking && (
          <div className={styles.thinking} role="status" aria-label="Thinking">
            <KhatamStar /><KhatamStar /><KhatamStar />
          </div>
        )}
      </div>
      <AskForm onAsk={ask} />
      {live && <p className={styles.note}>Written by AI, so it can be wrong. Ouael confirms anything important himself.</p>}
    </>
  );
}
