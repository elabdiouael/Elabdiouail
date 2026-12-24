import { FEEL } from '@/config/feel.config';
import { useFeelStore } from '@/portfolio2d/feel/feelStore';

/** Lets the hand feel something: `name` = a pattern of FEEL.vibrate. Silent where the phone cannot (iPhones). */
export function buzz(name) {
  if (useFeelStore.getState().haptics) navigator.vibrate?.(FEEL.vibrate[name]);
}
