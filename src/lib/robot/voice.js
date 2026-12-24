import { ROBOT } from '@/config/robot.config';
import { getAudioBus, oneShot } from '@/lib/audio/audioCore';
import { darijaForFrenchVoice } from './pronounce';

const { pitch, rate, maxCharacters, babble } = ROBOT.voice;
/** Darija has no voice of its own on any device: the French one reads it. */
const VOICE_OF = { en: 'en', fr: 'fr', ary: 'fr', ar: 'ar' };
const synth = () => (typeof window === 'undefined' ? null : window.speechSynthesis);

/** A voice installed on this device: online voices would send Zelli's words to someone else's server. */
function deviceVoice(language) {
  const wanted = VOICE_OF[language];
  const mine = (synth()?.getVoices() ?? []).filter((v) => v.localService && v.lang.toLowerCase().startsWith(wanted));
  return mine.find((v) => v.default) ?? mine[0] ?? null;
}

/** The first sentences, up to the one that passes the limit. */
function shorten(text) {
  let read = '';
  for (const sentence of text.replace(/\s+/g, ' ').match(/[^.!?؟]+[.!?؟]*/g) ?? []) {
    if (read && read.length + sentence.length > maxCharacters) break;
    read += sentence;
  }
  return read.trim();
}

/** Little glass syllables that follow the letters of the text. Returns how long they last, in seconds. */
function babbled(text) {
  const bus = getAudioBus();
  if (!bus) return 0;
  const syllables = [...text.toLowerCase()].filter((c, i) => /[aeiouy39\u0621-\u064a ]/.test(c) && i % 2 === 0).slice(0, babble.maxSyllables);
  const seconds = syllables.length * babble.syllableSeconds;
  const out = oneShot(bus, babble.gain, 0.25, seconds + 0.3);
  syllables.forEach((letter, i) => {
    if (letter === ' ') return;
    const t = bus.ctx.currentTime + i * babble.syllableSeconds;
    const osc = bus.ctx.createOscillator();
    const level = bus.ctx.createGain();
    const height = babble.base + ((letter.charCodeAt(0) * 37) % 100) / 100 * babble.spread;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(height, t);
    osc.frequency.linearRampToValueAtTime(height * 1.18, t + babble.syllableSeconds);
    level.gain.setValueAtTime(0, t);
    level.gain.linearRampToValueAtTime(1, t + 0.012);
    level.gain.exponentialRampToValueAtTime(0.001, t + babble.syllableSeconds * 0.95);
    osc.connect(level).connect(out);
    osc.start(t);
    osc.stop(t + babble.syllableSeconds);
  });
  return seconds;
}

/** Loads the list of voices, which browsers fill in late. */
export const prepareVoice = () => void synth()?.getVoices();

export const hushVoice = () => synth()?.cancel();

/** Says a text aloud. `onTalk(true | false)` = the mouth starts / stops moving. */
export function speak(text, language, onTalk) {
  hushVoice();
  const words = shorten(text);
  const voice = deviceVoice(language);
  if (!voice) {
    const seconds = babbled(words);
    if (seconds) onTalk(true);
    if (seconds) setTimeout(() => onTalk(false), seconds * 1000);
    return;
  }
  const speech = new SpeechSynthesisUtterance(language === 'ary' ? darijaForFrenchVoice(words) : words);
  Object.assign(speech, { voice, lang: voice.lang, pitch, rate: rate[language] });
  speech.onstart = () => onTalk(true);
  speech.onend = () => onTalk(false);
  synth().speak(speech);
}
