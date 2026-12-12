import { useEffect } from 'react';
import { Dimensions } from 'react-native';
import { useLatestCallback } from '../internal/useLatestCallback';

/**
 * Called when the window dimensions change
 */
export function useResize(fn: () => void): void {
  const onResize = useLatestCallback(fn);

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', onResize);
    return () => subscription.remove();
  }, [onResize]);
}
