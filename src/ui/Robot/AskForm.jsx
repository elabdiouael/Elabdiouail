'use client';

import { useState } from 'react';
import { ROBOT } from '@/config/robot.config';
import { useRobotStore } from '@/store/useRobotStore';
import styles from './AskForm.module.css';
import { KhatamStar } from './KhatamStar';
import { RobotIcon } from './RobotIcon';

/** Where the question is written. The star turns to emerald as soon as there is something to send. */
export function AskForm({ onAsk }) {
  const [text, setText] = useState('');
  const thinking = useRobotStore((s) => s.thinking);
  const ready = Boolean(text.trim());

  const send = (e) => {
    e.preventDefault();
    if (!ready || thinking) return;
    onAsk(text);
    setText('');
  };
  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
  };

  return (
    <form className={styles.ask} onSubmit={send}>
      <label className="srOnly" htmlFor="robot-question">Your question</label>
      <textarea
        id="robot-question"
        data-autofocus
        dir="auto"
        rows={1}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        maxLength={ROBOT.api.maxQuestion}
        placeholder="Ask in any language"
        autoComplete="off"
        enterKeyHint="send"
      />
      <button type="submit" className={styles.send} data-ready={ready || undefined} data-thinking={thinking || undefined} aria-label="Send your question" title="Send (Enter)">
        <KhatamStar size={48} className={styles.star} />
        <span className={styles.arrow}><RobotIcon name="send" size={22} /></span>
      </button>
    </form>
  );
}
