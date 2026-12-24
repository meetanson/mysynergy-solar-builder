import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { BOOTH } from '../config/booth';
import { dict, type DictKey } from './dict';
import type { L10n, Lang } from '../config/components';
import { ENTRY } from '../lib/entry';

const STORAGE_KEY = 'mysynergy-lang';

type Vars = Record<string, string | number>;
interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: DictKey, vars?: Vars) => string;
  l: (text: L10n) => string;
}

const Ctx = createContext<LangCtx | null>(null);

function readStored(): Lang {
  if (BOOTH) return 'zh'; // 攤位平板每次都從預設語言開始 / a booth tablet always starts in the default language
  if (ENTRY.lang) return ENTRY.lang; // 從官網過來就用官網的語言 / keep the language chosen on the main website
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'zh' || v === 'ms' ? v : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStored);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    document.title = dict[lang].pageTitle;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable — ignore */
    }
  }, [lang]);

  const t = useCallback(
    (key: DictKey, vars?: Vars) => {
      let s: string = dict[lang][key];
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
      return s;
    },
    [lang],
  );
  const l = useCallback((text: L10n) => text[lang], [lang]);

  const value = useMemo(() => ({ lang, setLang: setLangState, t, l }), [lang, t, l]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useT() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useT must be used inside LanguageProvider');
  return c;
}
