'use client';

import { useEffect } from 'react';
import { ROBOT } from '@/config/robot.config';
import { LINES } from '@/data/robot/lines';
import { playRobotChirp } from '@/lib/robot/robotSound';
import { hushVoice, prepareVoice, speak } from '@/lib/robot/voice';
import { useGameStore } from '@/store/useGameStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useRobotStore } from '@/store/useRobotStore';

/** Switching the sound on starts the audio a moment later. */
const AUDIO_START_MS = 250;
const chosen = () => useLanguageStore.getState().language;

/** The mouth moves for as long as the voice speaks. */
const moveMouth = (talking) => useRobotStore.setState({ talkUntil: performance.now() + (talking ? ROBOT.talk.maxMs * 4 : 0) });
const say = (text, language = chosen()) => useGameStore.getState().soundOn && speak(text, language, moveMouth);
const isWelcoming = () => useGameStore.getState().phase === 'robot' && useRobotStore.getState().view === 'welcome';
const sayWelcome = () => isWelcoming() && say(LINES[chosen()].welcome.ask);

/** While the sound is on, Zelli says its lines and answers aloud, and chirps when a letter has arrived. */
export function useRobotVoice() {
  useEffect(() => {
    prepareVoice();
    const offGame = useGameStore.subscribe((s, prev) => {
      if ((prev.soundOn && !s.soundOn) || (prev.phase === 'robot' && s.phase !== 'robot') || s.isClassicView) hushVoice();
      if (s.soundOn && !prev.soundOn) setTimeout(sayWelcome, AUDIO_START_MS);
      if (s.phase === 'robot' && prev.phase !== 'robot') sayWelcome();
    });
    const offRobot = useRobotStore.subscribe((s, prev) => {
      if (s.bubble && s.bubble !== prev.bubble) say(s.bubble.text);
      if (!prev.thinking && s.thinking) hushVoice();
      const last = s.messages[s.messages.length - 1];
      if (prev.thinking && !s.thinking && last.from === 'robot') say(last.text, last.language ?? undefined);
      if (s.delivery === 'delivered' && prev.delivery !== 'delivered' && useGameStore.getState().soundOn) playRobotChirp([0, 1, 2, 3]);
    });
    return () => {
      offGame();
      offRobot();
      hushVoice();
    };
  }, []);
}
