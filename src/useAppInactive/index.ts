import { Platform } from 'react-native';
import { useAppState } from '../internal/useAppState';

/**
 * Called when the app leaves the foreground (AppState becomes `inactive` on iOS, `background` on Android)
 */
export function useAppInactive(fn: () => void): void {
  useAppState(Platform.OS === 'ios' ? 'inactive' : 'background', fn);
}
