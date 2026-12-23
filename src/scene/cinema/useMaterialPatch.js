'use client';

import { useCallback, useEffect, useRef } from 'react';

/** Ref callback for a JSX material that applies `attach(material)` while it is mounted. */
export function useMaterialPatch(attach) {
  const undo = useRef(null);
  const ref = useCallback(
    (material) => {
      undo.current?.();
      undo.current = material ? attach(material) : null;
    },
    [attach],
  );
  useEffect(() => () => undo.current?.(), []);
  return ref;
}
