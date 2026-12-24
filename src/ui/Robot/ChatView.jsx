'use client';

import { useEffect, useRef } from 'react';
import { useText } from '@/hooks/useText';
import { useRobotStore } from '@/store/useRobotStore';
import { askZelli } from './askZelli';
import { AskForm } from './AskForm';
import { ChatMessage } from './ChatMessage';
import styles from './ChatView.module.css';
import { KhatamStar } from './KhatamStar';

/** Conversation with the robot: free questions in any language, each answer with one thing to do next. */
export function ChatView() {
  const { robot } = useText();
  const messages = useRobotStore((s) => s.messages);
  const thinking = useRobotStore((s) => s.thinking);
  const log = useRef(null);
  const live = messages.some((m) => m.live);

  useEffect(() => {
    log.current.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  return (
    <>
      <div ref={log} className={styles.log} role="log" aria-label={robot.conversation} tabIndex={0}>
        {messages.map((m, i) => <ChatMessage key={m.id} message={m} isLast={i === messages.length - 1 && !thinking} onAsk={askZelli} />)}
        {thinking && (
          <div className={styles.thinking} role="status" aria-label={robot.thinking}>
            <KhatamStar /><KhatamStar /><KhatamStar />
          </div>
        )}
      </div>
      <AskForm onAsk={askZelli} />
      {live && <p className={styles.note}>{robot.ai}</p>}
    </>
  );
}
