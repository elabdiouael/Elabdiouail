import { ROBOT } from '@/config/robot.config';
import styles from './SpokenWords.module.css';

/** A line that appears word by word, as it is said. The whole text is there at once for screen readers. */
export function SpokenWords({ text }) {
  return text.split(' ').map((word, i) => (
    <span key={`${i}-${word}`} className={styles.word} style={{ animationDelay: `${i * ROBOT.welcome.wordMs}ms` }}>{word} </span>
  ));
}
