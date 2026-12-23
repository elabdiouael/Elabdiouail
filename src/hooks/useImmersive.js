'use client';

import { useSyncExternalStore } from 'react';
import { isImmersive, watchImmersive } from '@/lib/fullscreen';

/** Live: does the museum have the whole screen to itself (no browser bars)? */
export const useImmersive = () => useSyncExternalStore(watchImmersive, isImmersive, () => false);
