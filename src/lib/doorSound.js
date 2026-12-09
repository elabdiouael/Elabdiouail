import { DOORS_CONFIG } from '@/config/doors.config';
import { getSharedAudioContext } from '@/lib/ambientSoundscape';

let noiseBuffer = null;

function whiteNoise(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const length = Math.floor(ctx.sampleRate * 1.2);
  noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  return noiseBuffer;
}

/**
 * Soft motorised glide: a band-passed air hush sweeping up (opening) or down
 * (closing) over a faint low motor hum. Silent until the ambient sound is on.
 */
export function playDoorGlide(opening) {
  const ctx = getSharedAudioContext();
  if (!ctx || ctx.state !== 'running') return;
  const { gain, seconds, hiss, hum } = DOORS_CONFIG.sound;
  const now = ctx.currentTime;

  const out = ctx.createGain();
  out.gain.setValueAtTime(0, now);
  out.gain.linearRampToValueAtTime(gain, now + 0.08);
  out.gain.setValueAtTime(gain, now + seconds * 0.7);
  out.gain.linearRampToValueAtTime(0, now + seconds);
  out.connect(ctx.destination);

  const noise = ctx.createBufferSource();
  noise.buffer = whiteNoise(ctx);
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.value = 0.8;
  const [lo, hi] = opening ? hiss : [hiss[1], hiss[0]];
  band.frequency.setValueAtTime(lo, now);
  band.frequency.exponentialRampToValueAtTime(hi, now + seconds);
  const hushGain = ctx.createGain();
  hushGain.gain.value = 0.35;
  noise.connect(band).connect(hushGain).connect(out);

  const motor = ctx.createOscillator();
  motor.type = 'triangle';
  motor.frequency.setValueAtTime(hum, now);
  const motorGain = ctx.createGain();
  motorGain.gain.value = 0.18;
  motor.connect(motorGain).connect(out);

  noise.start(now);
  motor.start(now);
  noise.stop(now + seconds + 0.05);
  motor.stop(now + seconds + 0.05);
  motor.onended = () => out.disconnect();
}
