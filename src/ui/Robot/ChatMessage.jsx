'use client';

import { useText } from '@/hooks/useText';
import styles from './ChatMessage.module.css';
import { KhatamStar } from './KhatamStar';
import { MessageAction } from './MessageAction';
import tile from './tile.module.css';

/** One line of the conversation; Zelli's last one carries what to do and what to ask next. */
export function ChatMessage({ message, isLast, onAsk }) {
  const { robot } = useText();
  const { from, text, action, language, questions, obey } = message;
  if (from === 'visitor') return <p className={styles.visitor} dir="auto">{text}</p>;
  // An Arabic answer may open with a Latin name; it still reads from the right.
  const dir = language === 'ar' ? 'rtl' : 'auto';
  return (
    <div className={styles.robot} dir={dir === 'rtl' ? dir : undefined}>
      <KhatamStar className={styles.mark} />
      <div className={styles.said}>
        <p dir={dir}>{text}</p>
        {isLast && action && <MessageAction action={action} language={language} obey={obey} />}
      </div>
      {isLast && questions?.length > 0 && (
        <ul className={styles.questions} aria-label={robot.next}>
          {questions.map((q) => (
            <li key={q}><button type="button" className={tile.plain} dir="auto" onClick={() => onAsk(q)}>{q}</button></li>
          ))}
        </ul>
      )}
    </div>
  );
}
