import { useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useLatestCallback } from './useLatestCallback';

export function useScreenVisibility(event: 'show' | 'hide', fn: () => void) {
  const notify = useLatestCallback(fn);

  useFocusEffect(
    useCallback(() => {
      // Each focus period starts and ends hidden, even if it spans an app resume.
      let visible = false;
      const setVisible = (next: boolean) => {
        if (visible === next) return;
        visible = next;
        if (event === (visible ? 'show' : 'hide')) {
          notify();
        }
      };

      const onChange = (state: AppStateStatus) =>
        setVisible(state === 'active');
      onChange(AppState.currentState);
      const subscription = AppState.addEventListener('change', onChange);

      return () => {
        subscription.remove();
        setVisible(false);
      };
    }, [event, notify]),
  );
}
