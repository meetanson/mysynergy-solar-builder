import type { CaseType } from '../config/components';
import { rebateEstimate, rebateOpen } from '../config/rebates';
import { useT } from '../i18n/LanguageContext';
import { formatMoney, type Summary } from '../lib/calc';

/** 政府補助提示，到期自動消失 / government rebate note that disappears once applications close */
export function RebateNote({ caseType, summary, className = '' }: { caseType: CaseType; summary: Summary; className?: string }) {
  const { t } = useT();
  if (!rebateOpen(caseType)) return null;
  const home = caseType === 'residential';
  const v = home ? rebateEstimate(caseType, summary.kwp, summary.inverterKw) : 0;
  return (
    <aside className={`tnum rounded-xl border border-amber-line bg-amber-soft p-4 text-sm leading-[1.6] ${className}`}>
      <p className="font-semibold text-amber-deep">{v > 0 ? t('rebateHomeEst', { v: formatMoney(v) }) : t(home ? 'rebateHome' : 'rebateBakti')}</p>
      <p className="mt-1 text-zinc-600">{t(home ? 'rebateHomeNote' : 'rebateBaktiNote')}</p>
    </aside>
  );
}
