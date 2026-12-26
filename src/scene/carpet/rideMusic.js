import { CARPET } from '@/config/carpet.config';
import { getAudioBus, noiseBuffer } from '@/lib/audio/audioCore';
import { pluck } from '@/lib/audio/pluck';
import { carpetPose } from '@/lib/carpet/carpetPose';
import { useGameStore } from '@/store/useGameStore';

const { music: M, flight } = CARPET;

/** The air around the carpet: a band of noise that rises with the speed. */
function openWind({ ctx, dry }) {
  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer(ctx);
  source.loop = true;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.value = 0.8;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  source.connect(band).connect(gain).connect(dry);
  source.start();
  return { source, band, gain };
}

/** Music of the flight: a string plucked every meter or so, and the wind. Silent while the sound is off. */
export function createRideMusic() {
  let wind = null;
  let plucked = 0;
  const stop = () => {
    wind?.source.stop();
    wind?.gain.disconnect();
    wind = null;
  };
  return {
    stop,
    update() {
      const { ridden, s, speed } = carpetPose;
      const note = Math.floor(s / M.every);
      const bus = ridden && useGameStore.getState().soundOn ? getAudioBus() : null;
      if (bus && note > plucked) pluck(M.tune[note % M.tune.length], M.level);
      plucked = note;
      if (!bus) return void (wind && stop());
      wind ??= openWind(bus);
      const k = speed / flight.speed;
      wind.gain.gain.setTargetAtTime(M.wind.gain * k * k, bus.ctx.currentTime, 1 / M.wind.lambda);
      wind.band.frequency.setTargetAtTime(M.wind.band + M.wind.sweep * k, bus.ctx.currentTime, 1 / M.wind.lambda);
    },
  };
}
