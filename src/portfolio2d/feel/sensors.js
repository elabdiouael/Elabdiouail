import { finePointer } from '@/portfolio2d/hooks/useMotionPrefs';

const events = () => [window.DeviceOrientationEvent, window.DeviceMotionEvent].filter(Boolean);
const guarded = () => events().filter((E) => typeof E.requestPermission === 'function');

/** A phone or tablet that can tell how it is held (browsers only say so on https). */
export const canTilt = () => !finePointer() && window.isSecureContext && events().length > 0;

/** iPhones and iPads show their own "allow motion" question first; elsewhere the browser's settings answer it. */
export const asksFirst = () => navigator.vendor.startsWith('Apple') && guarded().length > 0;

export const canVibrate = () => !finePointer() && typeof navigator.vibrate === 'function';

/**
 * May the page read the sensors? true or false, or null when the browser would not even ask because the
 * call did not come straight from a tap.
 */
export async function allowSensors() {
  try {
    const answers = await Promise.all(guarded().map((E) => E.requestPermission()));
    return answers.every((a) => a === 'granted');
  } catch {
    return null;
  }
}
