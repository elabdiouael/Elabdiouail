'use client';

import { useEffect, useState } from 'react';

const cache = new Map();

/** HEAD-checks a static file once per session: null while checking, then true / false. */
export function useFileExists(url) {
  const [result, setResult] = useState({ url, exists: cache.has(url) ? cache.get(url) : null });
  useEffect(() => {
    if (cache.has(url)) return undefined;
    let alive = true;
    fetch(url, { method: 'HEAD' })
      .then((r) => r.ok)
      .catch(() => false)
      .then((ok) => {
        cache.set(url, ok);
        if (alive) setResult({ url, exists: ok });
      });
    return () => {
      alive = false;
    };
  }, [url]);
  if (cache.has(url)) return cache.get(url);
  return result.url === url ? result.exists : null;
}
