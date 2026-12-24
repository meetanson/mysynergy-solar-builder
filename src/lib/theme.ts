import { useSyncExternalStore } from 'react';

/**
 * 太陽或月亮主題，規則和官網一樣：訪客裝置的時間 07:00 到 19:00 是太陽，其餘是月亮。
 * index.html 開頭的小程式在畫面出現前就決定好，這裡負責按鈕、重畫和跨站帶過去。
 * Sun or moon theme by the visitor's clock (07:00–19:00 is day), same rule as the main website.
 * The inline script in index.html decides before first paint; this file handles switching.
 */
export type Theme = 'day' | 'night';
export const THEME_KEY = 'ms-theme';

export function themeAt(hour: number): Theme {
  return hour >= 7 && hour < 19 ? 'day' : 'night';
}

const listeners = new Set<() => void>();
let snapshot: { night: boolean; picked: Theme | null } | null = null;

function readPicked(): Theme | null {
  try {
    const v = sessionStorage.getItem(THEME_KEY);
    return v === 'day' || v === 'night' ? v : null;
  } catch {
    return null;
  }
}

function read() {
  return (snapshot ??= { night: document.documentElement.dataset.theme === 'night', picked: readPicked() });
}

function apply(theme: Theme, picked: Theme | null) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'night' ? '#0a1122' : '#FAFAFA');
  snapshot = { night: theme === 'night', picked };
  listeners.forEach((f) => f());
}

/** 按了按鈕：這次瀏覽都照訪客選的 / a manual choice lasts for this visit */
export function switchTheme(theme: Theme) {
  try { sessionStorage.setItem(THEME_KEY, theme); } catch { /* storage unavailable */ }
  apply(theme, theme);
}

/** 頁面開著過了早上或晚上 7 點，回來看時跟著換 / re-check the clock when the visitor comes back */
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || readPicked()) return;
    const now = themeAt(new Date().getHours());
    if ((now === 'night') !== read().night) apply(now, null);
  });
}

export function useTheme() {
  return useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, read);
}

/** 去官網時帶上訪客自己選的主題 / carry a manual choice over to the main website */
export function withTheme(url: string, picked: Theme | null) {
  return picked ? `${url}?theme=${picked}` : url;
}
