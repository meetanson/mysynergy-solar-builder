import type { DictKey } from '../i18n/dict';
import { useT } from '../i18n/LanguageContext';
import { hasLeadGate } from '../lib/lead';

const STEPS: DictKey[] = ['stepContact', 'stepSite', 'stepBuild', 'stepQuote'];

/** 流程進度：聯絡資料 → 選案件 → 組裝 → 報價 / where the customer is in the flow */
export function Steps({ current, className = '' }: { current: 1 | 2 | 3 | 4; className?: string }) {
  const { t } = useT();
  const first = hasLeadGate() ? 0 : 1; // 沒有聯絡表單就從選地點算起 / without the contact form, the first step is the site
  return (
    <ol aria-label={t('stepsLabel')} className={`items-center gap-2 text-xs sm:text-sm ${className}`}>
      {STEPS.slice(first).map((key, i) => {
        const n = i + 1 + first;
        const on = n === current;
        const done = n < current;
        return (
          <li key={key} aria-current={on ? 'step' : undefined} className={`flex items-center gap-2 whitespace-nowrap ${on ? 'font-semibold text-ink' : 'text-zinc-600'}`}>
            {i > 0 && <span className={`h-px w-3 sm:w-6 ${done || on ? 'bg-amber' : 'bg-zinc-400'}`} aria-hidden="true" />}
            <span className={`h-2 w-2 shrink-0 rounded-full ${on || done ? 'bg-amber' : 'border border-zinc-500'}`} aria-hidden="true" />
            {t(key)}
          </li>
        );
      })}
    </ol>
  );
}
