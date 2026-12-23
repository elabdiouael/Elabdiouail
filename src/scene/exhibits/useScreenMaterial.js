'use client';

import { useEffect, useLayoutEffect, useMemo } from 'react';
import { createScreenMaterial } from './screenMaterial';
import { useScreenTexture } from './useScreenTexture';

/** { material, texture } of the screen currently showing `exhibit` (preview or live video). */
export function useScreenMaterial(exhibit, brightness) {
  const texture = useScreenTexture(exhibit);
  const material = useMemo(() => createScreenMaterial(brightness), [brightness]);
  useLayoutEffect(() => material.userData.show(exhibit, texture), [material, exhibit, texture]);
  useEffect(() => () => material.dispose(), [material]);
  return { material, texture };
}
