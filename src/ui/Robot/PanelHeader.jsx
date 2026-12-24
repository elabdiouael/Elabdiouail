'use client';

import { ROBOT_NAME } from '@/data/robot/persona';
import { useText } from '@/hooks/useText';
import { useRobotStore } from '@/store/useRobotStore';
import styles from './PanelHeader.module.css';
import { RobotFaceIcon } from './RobotFaceIcon';
import { RobotIcon } from './RobotIcon';
import tile from './tile.module.css';
import { ZelligeBand } from './ZelligeBand';

/** Who you are talking to, what it can do for you, and the way out. */
export function PanelHeader({ onClose }) {
  const { robot } = useText();
  const view = useRobotStore((s) => s.view);
  const thinking = useRobotStore((s) => s.thinking);
  const service = useRobotStore((s) => s.service);
  const started = useRobotStore((s) => s.messages.length > 1);
  const { setView, takePaper, startOver } = useRobotStore.getState();
  const tabs = [
    ['ask', robot.ask, view === 'chat', () => setView('chat')],
    ['site', robot.order, view === 'services' || (view === 'letter' && Boolean(service)), () => setView('services')],
    ['letter', robot.write, view === 'letter' && !service, takePaper],
  ];

  return (
    <header className={styles.header}>
      <ZelligeBand className={styles.band} />
      <div className={styles.who}>
        <span className={styles.face}><RobotFaceIcon size={40} /></span>
        <div>
          <h2 className={styles.name}>{ROBOT_NAME}</h2>
          <p className={styles.status}>{thinking ? robot.thinking : robot.languages}</p>
        </div>
      </div>
      <div className={styles.tools}>
        {view === 'chat' && started && (
          <button type="button" className={tile.square} onClick={startOver} aria-label={robot.again} title={robot.again}><RobotIcon name="again" /></button>
        )}
        <button type="button" className={tile.square} onClick={onClose} aria-label={robot.close} title={`${robot.close} (Esc)`}><RobotIcon name="close" /></button>
      </div>
      <nav className={styles.tabs} aria-label={robot.can}>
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
