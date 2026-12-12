import { useEffect } from 'react';
import { useLatestCallback } from '../internal/useLatestCallback';

/**
 * Called once when the component is unmounted
 */
export function useUnmount(fn: () => void): void {
  const onUnmount = useLatestCallback(fn);
  useEffect(() => onUnmount, [onUnmount]);
}
