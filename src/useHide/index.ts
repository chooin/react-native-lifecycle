import { useScreenVisibility } from '../internal/useScreenVisibility';

/** Called once when a visible screen loses focus, unmounts, or the app leaves the foreground. */
export function useHide(fn: () => void): void {
  useScreenVisibility('hide', fn);
}
