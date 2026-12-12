import { useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useLatestCallback } from './useLatestCallback';

export function useAppState(target: AppStateStatus, fn: () => void) {
  const notify = useLatestCallback(fn);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (state === target) notify();
    });
    return () => subscription.remove();
  }, [target, notify]);
}
