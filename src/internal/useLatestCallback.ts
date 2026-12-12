import { useCallback, useLayoutEffect, useRef } from 'react';

export function useLatestCallback(fn: () => void): () => void {
  const ref = useRef(fn);

  // A suspended render must not replace the callback of the visible screen.
  useLayoutEffect(() => {
    ref.current = fn;
  }, [fn]);

  return useCallback(() => ref.current(), []);
}
