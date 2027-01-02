import { useLayoutEffect, useState, type RefObject } from 'react';
import { IS_COARSE, getHardwareKeyboard } from '../device';

/** Focus synchronously within the gesture. Wait for the keyboard's viewport
 * changes before measuring suggestions, without delaying text entry. */
export function usePanelAfterFocus(open: boolean, readOnly: boolean, input: RefObject<HTMLElement | null>) {
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => {
    if (!open) {
      setReady(false);
      return;
    }
    const win = input.current?.ownerDocument.defaultView;
    const vv = win?.visualViewport;
    if (!IS_COARSE || readOnly || !win || !vv || getHardwareKeyboard()) {
      setReady(true);
      return;
    }
    let quiet = 0;
    const stop = () => {
      win.clearTimeout(quiet);
      win.clearTimeout(limit);
      vv.removeEventListener('resize', moved);
      vv.removeEventListener('scroll', moved);
      win.removeEventListener('resize', moved);
    };
    const finish = () => { stop(); setReady(true); };
    const moved = () => {
      win.clearTimeout(quiet);
      quiet = win.setTimeout(finish, 110);
    };
    // Floating or already-open keyboards may emit no viewport event.
    const limit = win.setTimeout(finish, 650);
    vv.addEventListener('resize', moved);
    vv.addEventListener('scroll', moved);
    win.addEventListener('resize', moved);
    return stop;
  }, [open, readOnly, input]);
  return !IS_COARSE || readOnly || ready;
}
