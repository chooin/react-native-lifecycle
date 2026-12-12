import { useAppState } from '../internal/useAppState';

/**
 * Called when the app returns to the foreground (AppState becomes `active`)
 */
export function useAppActive(fn: () => void): void {
  useAppState('active', fn);
}
