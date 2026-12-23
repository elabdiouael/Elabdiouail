import { ROBOT } from '@/config/robot.config';
import { getAudioBus, oneShot } from '@/lib/audio/audioCore';

/** A short glassy phrase, like a tapped tea glass. `steps` index the scale in robot.config. */
export function playRobotChirp(steps = [0, 2, 3]) {
  const b = getAudioBus();
  if (!b) return;
  const { gain, notes, noteSeconds } = ROBOT.sound;
  const { ctx } = b;
  const out = oneShot(b, gain, 0.35, steps.length * noteSeconds + 0.4);
  steps.forEach((step, i) => {
    const t = ctx.currentTime + i * noteSeconds;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(notes[step % notes.length], t);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    osc.connect(g).connect(out);
    osc.start(t);
    osc.stop(t + 0.34);
  });
}
