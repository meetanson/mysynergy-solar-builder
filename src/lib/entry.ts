import { IMPACT, type CaseType, type Lang } from '../config/components';

export interface Entry { lang: Lang | null; caseType: CaseType | null; bill: number | null; }

/**
 * 從官網連過來時，網址帶著語言、地點類型和電費，客人不用再填一次。
 * Reads what the main website passes along: ?lang=en&case=residential&bill=450
 */
export function parseEntry(search: string): Entry {
  const q = new URLSearchParams(search);
  const lang = q.get('lang');
  const c = q.get('case');
  const caseType = c === 'residential' || c === 'commercial' ? c : null;
  const raw = q.get('bill') ?? '';
  let bill: number | null = null;
  if (caseType && /^\d{1,9}$/.test(raw)) {
    const [min, max] = IMPACT[caseType].billRange;
    // 比這類地點的範圍還小就不採用，免得悄悄改掉客人的數字 / below the range: drop it rather than change the visitor's figure
    if (Number(raw) >= min) bill = Math.min(max, Number(raw));
  }
  return { lang: lang === 'zh' || lang === 'en' || lang === 'ms' ? lang : null, caseType, bill };
}

/** 讀完就從網址拿掉，之後換語言或重新整理才不會被改回來 / removed from the address after reading */
export const ENTRY: Entry = (() => {
  if (typeof location === 'undefined') return parseEntry('');
  const entry = parseEntry(location.search);
  const q = new URLSearchParams(location.search);
  if (['lang', 'case', 'bill', 'theme'].some((k) => q.has(k))) {
    ['lang', 'case', 'bill', 'theme'].forEach((k) => q.delete(k));
    const rest = q.toString();
    try { history.replaceState(history.state, '', location.pathname + (rest ? `?${rest}` : '') + location.hash); } catch { /* sandboxed page */ }
  }
  return entry;
})();
