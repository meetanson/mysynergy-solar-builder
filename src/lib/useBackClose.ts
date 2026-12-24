import { useEffect, useRef } from 'react';
import { BOOTH } from '../config/booth';

const layers: object[] = [];
const closers = new Map<object, () => void>();
let ignore = 0;

if (typeof window !== 'undefined' && !BOOTH) {
  window.addEventListener('popstate', () => {
    if (ignore > 0) { ignore--; return; }
    const top = layers.pop();
    if (top) closers.get(top)?.();
  });
}

/**
 * 手機的「返回」先關掉報價單或回到選地點，不會直接離開網站。攤位平板不用。
 * The phone's Back button closes this layer first instead of leaving the site.
 * A layer that is already open on load (a link from the main website) adds nothing, so Back returns there.
 */
export function useBackClose(open: boolean, close: () => void) {
  const latest = useRef(close);
  latest.current = close;
  const openAtLoad = useRef(open);
  useEffect(() => {
    if (!open) { openAtLoad.current = false; return; }
    if (BOOTH || openAtLoad.current) return;
    const me = {};
    layers.push(me);
    closers.set(me, () => latest.current());
    history.pushState({ solar: layers.length }, '');
    return () => {
      closers.delete(me);
      const i = layers.indexOf(me);
      if (i < 0) return; // 已經按過返回 / Back already removed it
      layers.splice(i, 1);
      ignore++;
      history.back();
    };
  }, [open]);
}
