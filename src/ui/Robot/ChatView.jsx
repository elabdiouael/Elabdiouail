'use client';

import { useEffect, useRef, useState } from 'react';
import { ROBOT } from '@/config/robot.config';
import { ROOM_NAMES, SUGGESTIONS } from '@/data/robot/persona';
import { visitorPose } from '@/lib/visitorPose';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useRobotStore } from '@/store/useRobotStore';
import styles from './ChatView.module.css';
import { MessageAction } from './MessageAction';

const ask = (text) => useRobotStore.getState().ask(text, ROOM_NAMES[zoneAt(visitorPose.x, visitorPose.z)]);

/** Conversation with the robot: free questions in any language, answers with one thing to do next. */
export function ChatView() {
  const messages = useRobotStore((s) => s.messages);
  const thinking = useRobotStore((s) => s.thinking);
  const [text, setText] = useState('');
  const log = useRef(null);
  const live = messages.some((m) => m.live);

  useEffect(() => {
    log.current.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim() || thinking) return;
    ask(text);
    setText('');
  };

  return (
    <>
      <div ref={log} className={styles.log} role="log" aria-label="Conversation" tabIndex={0}>
        {messages.map((m, i) => (
          <div key={m.id} className={m.from === 'robot' ? styles.robot : styles.visitor}>
            <p dir="auto">{m.text}</p>
            {m.action && i === messages.length - 1 && !thinking && <MessageAction action={m.action} />}
          </div>
        ))}
        {thinking && <div className={styles.dots} role="status" aria-label="Thinking"><i /><i /><i /></div>}
        {messages.length === 1 && !thinking && (
          <div className={styles.chips}>
            {SUGGESTIONS.map((s) => <button key={s} type="button" onClick={() => ask(s)}>{s}</button>)}
          </div>
        )}
      </div>
      <form className={styles.ask} onSubmit={send}>
        <label className="srOnly" htmlFor="robot-question">Your question</label>
        <input id="robot-question" data-autofocus dir="auto" value={text} onChange={(e) => setText(e.target.value)} maxLength={ROBOT.api.maxQuestion} placeholder="Ask in any language" autoComplete="off" enterKeyHint="send" />
        <button type="submit">Ask</button>
      </form>
      {live && <p className={styles.note}>Answers are written by AI and can be wrong. Ouael confirms anything important himself.</p>}
    </>
  );
}
