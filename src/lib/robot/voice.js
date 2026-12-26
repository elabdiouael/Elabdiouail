import { ROBOT } from '@/config/robot.config';
import { getAudioBus, oneShot } from '@/lib/audio/audioCore';
import { renderVoice } from './speech/renderVoice';
import { toSounds } from './speech/toSounds';

/**
 * Zelli's voice: a small speech machine of its own, the same on every device. The words never leave
 * the visitor's browser, and no installed voice is needed.
 */
const { gain, reverb, sampleRate, maxCharacters, gapSeconds } = ROBOT.voice;
let speaking = null;

/** The first sentences, up to the one that passes the limit. */
function sentencesOf(text) {
  const read = [];
  let length = 0;
  for (const sentence of text.replace(/\s+/g, ' ').match(/[^.!?؟]+[.!?؟]*/g) ?? []) {
    if (length && length + sentence.length > maxCharacters) break;
    length += sentence.length;
    if (sentence.trim()) read.push(sentence.trim());
  }
  return read;
}

/** Stops talking at once. */
export function hushVoice() {
  if (!speaking) return;
  const { source, timer, onTalk } = speaking;
  speaking = null;
  clearTimeout(timer);
  source?.stop();
  onTalk(false);
}

/** One sentence at a time: the next one is worked out while this one is heard. */
function sayNext(turn) {
  const bus = getAudioBus();
  if (speaking !== turn) return;
  const samples = turn.ready ?? prepare(turn);
  turn.ready = null;
  if (!bus || !samples) {
    speaking = null;
    turn.onTalk(false);
    return;
  }
  const buffer = bus.ctx.createBuffer(1, samples.length, sampleRate);
  buffer.copyToChannel(samples, 0);
  turn.source = bus.ctx.createBufferSource();
  turn.source.buffer = buffer;
  turn.source.connect(oneShot(bus, gain, reverb, buffer.duration + 0.3));
  turn.source.start();
  turn.onTalk(true);
  turn.timer = setTimeout(() => {
    turn.ready = prepare(turn);
    turn.timer = setTimeout(() => sayNext(turn), Math.max(0, (buffer.duration + gapSeconds) * 1000 - PREPARE_MS));
  }, PREPARE_MS);
}
const PREPARE_MS = 120;

function prepare({ sentences, language }) {
  const sentence = sentences.shift();
  return sentence ? renderVoice(toSounds(sentence, language), sampleRate) : null;
}

/** Says a text aloud. `onTalk(true | false)` = the mouth starts / stops moving. */
export function speak(text, language, onTalk) {
  hushVoice();
  speaking = { sentences: sentencesOf(text), language, onTalk, ready: null, source: null, timer: null };
  sayNext(speaking);
}
