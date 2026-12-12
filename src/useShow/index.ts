import { useScreenVisibility } from '../internal/useScreenVisibility';

/** Called when the screen has focus and the app becomes active, or vice versa. */
export function useShow(fn: () => void): void {
  useScreenVisibility('show', fn);
}
