import { ROBOT } from '@/config/robot.config';
import styles from './SpokenWords.module.css';

/** A line in gold foil, struck word by word as it is said. The whole text is there at once for screen readers. */
export function SpokenWords({ text }) {
  return text.split(' ').map((word, i) => (
    <span key={`${i}-${word}`} className={styles.word} style={{ '--said-at': `${i * ROBOT.welcome.wordMs}ms`, '--i': i }}>{word} </span>
  ));
}
