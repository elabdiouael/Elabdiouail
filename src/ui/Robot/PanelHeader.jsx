'use client';

import { LANGUAGES_LINE, ROBOT_NAME } from '@/data/robot/persona';
import { useRobotStore } from '@/store/useRobotStore';
import styles from './PanelHeader.module.css';
import { RobotFaceIcon } from './RobotFaceIcon';
import { RobotIcon } from './RobotIcon';
import tile from './tile.module.css';
import { ZelligeBand } from './ZelligeBand';

/** Who you are talking to, what it can do for you, and the way out. */
export function PanelHeader({ onClose }) {
  const view = useRobotStore((s) => s.view);
  const thinking = useRobotStore((s) => s.thinking);
  const service = useRobotStore((s) => s.service);
  const started = useRobotStore((s) => s.messages.length > 1);
  const { setView, takePaper, startOver } = useRobotStore.getState();
  const tabs = [
    ['ask', 'Ask', view === 'chat', () => setView('chat')],
    ['site', 'Order a website', view === 'services' || (view === 'letter' && Boolean(service)), () => setView('services')],
    ['letter', 'Write to Ouael', view === 'letter' && !service, takePaper],
  ];

  return (
    <header className={styles.header}>
      <ZelligeBand className={styles.band} />
      <div className={styles.who}>
        <span className={styles.face}><RobotFaceIcon size={40} /></span>
        <div>
          <h2 className={styles.name}>{ROBOT_NAME}</h2>
          <p className={styles.status}>{thinking ? 'Thinking' : LANGUAGES_LINE}</p>
        </div>
      </div>
      <div className={styles.tools}>
        {view === 'chat' && started && (
          <button type="button" className={tile.square} onClick={startOver} aria-label="Start a new conversation" title="Start a new conversation"><RobotIcon name="again" /></button>
        )}
        <button type="button" className={tile.square} onClick={onClose} aria-label="Close and keep walking" title="Close (Esc)"><RobotIcon name="close" /></button>
      </div>
      <nav className={styles.tabs} aria-label={`What ${ROBOT_NAME} can do`}>
        {tabs.map(([icon, label, current, open]) => (
          <button key={icon} type="button" className={tile.plain} aria-current={current ? 'true' : undefined} onClick={open} title={label}>
            <RobotIcon name={icon} size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </header>
  );
}
