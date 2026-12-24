import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { CURRENCY } from '../config/components';
import { COMPANY } from '../config/contact';
import { warningText } from '../i18n/warningText';
import { useT } from '../i18n/LanguageContext';
import { formatMoney, round, summarize } from '../lib/calc';
import { computeImpact } from '../lib/impact';
import { useDialog } from '../lib/useDialog';
import { ContactCard } from './ContactCard';
import { Logo } from './Header';
import { EmptyState } from './EmptyState';
import { RebateNote } from './RebateNote';
import { useFmtHours } from './ImpactPanel';
import type { QuoteEntry } from '../state/useBuild';

interface Props {
  quotes: QuoteEntry[];
  selectionEmpty: boolean;
  onClose: () => void;
  onStartOver: () => void;
  onNext?: () => void;
}

export function QuoteSummary({ quotes, selectionEmpty, onClose, onStartOver, onNext }: Props) {
  const { lang, t, l } = useT();
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const fmtH = useFmtHours();

  useDialog(dialogRef, true, onClose);

  const describe = (q: QuoteEntry) => {
    const s = summarize(q.caseType, q.qty);
    const im = computeImpact(s, q.caseType, q.bill);
    const lines = [
      COMPANY,
      `${t('configN', { n: q.id })} — ${t(q.caseType)}`,
      `${t('billLabel')}: ${formatMoney(q.bill)}`,
      `${round(s.kwp, 2)} kWp, ${round(s.dailyKwh, 1)} ${t('unitDay')}${s.batteryKwh ? `, ${s.batteryKwh} kWh` : ''}`,
      `${t('sumSave', { v: formatMoney(Math.round(im.savingsRm)) })} (${t('sumCover', { v: Math.round(im.coverage * 100) })}, ${t('estimate')})`,
      ...(im.usableKwh > 0 ? [`${t('kpiBackup')}: ${fmtH(im.backupBasicH)}`] : []),
      ...s.warnings.map((warning) => warningText(warning, t)),
      ...s.items.map((i) => `• ${l(i.comp.name)} × ${i.qty}${i.subtotal !== null ? ` — ${CURRENCY} ${formatMoney(i.subtotal)}` : ''}`),
      `${t('total')}: ${s.total !== null ? `${CURRENCY} ${formatMoney(s.total)}` : t('priceTbd')}`,
    ];
    return lines.join('\n');
  };

  /** QR code 用的精簡版：同事看得懂要報什麼就好 / just enough for an advisor to quote from */
  const describeShort = (q: QuoteEntry) => {
    const s = summarize(q.caseType, q.qty);
    return [`${t(q.caseType)}, ${round(s.kwp, 2)} kWp`, `${t('billLabel')}: ${q.bill}`, ...s.items.map((i) => `${l(i.comp.name)} x ${i.qty}`)].join('\n');
  };

  const copy = async () => {
    if (!quotes[0]) return;
    try {
      await navigator.clipboard.writeText(describe(quotes[0]));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked — ignore */
    }
  };

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="summary-title"
        className={`relative flex max-h-[88vh] w-full ${onNext ? 'max-w-2xl' : 'max-w-xl'} flex-col rounded-t-2xl border border-zinc-200/80 bg-surface sm:rounded-2xl`}
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 16, opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <div className="mx-auto mt-3 h-1 w-8 rounded-full bg-zinc-200 sm:hidden" aria-hidden="true" />
        <div className="flex items-center justify-between gap-4 px-4 pb-4 pt-4 sm:px-6 sm:pt-6">
          <h2 id="summary-title" className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
            {quotes.length ? t('summaryTitle') : t('quote')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('close')}
            className="ui grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-zinc-100 active:bg-zinc-200"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-4 sm:px-6">
          {quotes.length === 0 ? (
            <EmptyState
              icon={selectionEmpty ? 'parts' : 'quote'}
              title={t(selectionEmpty ? 'emptyPartsTitle' : 'emptyQuoteTitle')}
              body={t(selectionEmpty ? 'emptyPartsBody' : 'quoteEmpty')}
            />
          ) : (
            <div className="space-y-8">
              <ContactCard quoteText={describe(quotes[0]).replace(`${COMPANY}\n`, '')} scanText={describeShort(quotes[0])} />
              {quotes.map((q, idx) => {
                const s = summarize(q.caseType, q.qty);
                const im = computeImpact(s, q.caseType, q.bill);
                const showPrices = s.items.some((i) => i.subtotal !== null); // 全部待定時不重複列「價格待定」
                return (
                  <article key={q.id} className={idx > 0 ? 'border-t border-zinc-200/80 pt-8 opacity-80' : ''}>
                    <h3 className="font-medium">
                      {t('configN', { n: q.id })} <span className="text-zinc-500">{t(q.caseType)}</span>
                    </h3>
                    <div className="tnum mt-4 grid grid-cols-3 divide-x divide-zinc-200/80 rounded-xl border border-zinc-200/80">
                      <div className="px-1.5 py-3 sm:px-3">
                        <div className="text-xs text-zinc-500">{t('statKwp')}</div>
                        <div className="mt-1 font-display text-base sm:text-xl font-semibold tracking-[-0.02em]">
                          {round(s.kwp, 2).toFixed(2)}
                          <span className="ml-1 text-xs font-normal text-zinc-500">kWp</span>
                        </div>
                      </div>
                      <div className="px-1.5 py-3 sm:px-3">
                        <div className="text-xs text-zinc-500">{t('statDaily')}</div>
                        <div className="mt-1 font-display text-base sm:text-xl font-semibold tracking-[-0.02em]">
                          {round(s.dailyKwh, 1).toFixed(1)}
                          <span className="ml-1 text-xs font-normal text-zinc-500">kWh</span>
                        </div>
                      </div>
                      <div className="px-1.5 py-3 sm:px-3">
                        <div className="text-xs text-zinc-500">{t('statBattery')}</div>
                        <div className="mt-1 font-display text-base sm:text-xl font-semibold tracking-[-0.02em]">
                          {s.batteryKwh}
                          <span className="ml-1 text-xs font-normal text-zinc-500">kWh</span>
                        </div>
                      </div>
                    </div>
                    <ul className="tnum mt-4 space-y-2 text-sm leading-[1.6]">
                      <li>
                        <span className="font-display font-semibold text-amber-deep">{t('sumSave', { v: formatMoney(Math.round(im.savingsRm)) })}</span>{' '}
                        <span className="text-zinc-600">
                          {t('sumCover', { v: Math.round(im.coverage * 100) })} ({t('estimate')})
                        </span>
                      </li>
                      {im.usableKwh > 0 && (
                        <li className="text-zinc-600">
                          {t('kpiBackup')}: <span className="font-medium text-ink">{fmtH(im.backupBasicH)}</span>
                        </li>
                      )}
                      {s.warnings.map((warning) => (
                        <li key={warning.kind} className="text-amber-deep">{warningText(warning, t)}</li>
                      ))}
                      {q.caseType === 'commercial' && <li className="text-zinc-600">{t('voltageNote')}</li>}
                    </ul>
                    {idx === 0 && <RebateNote caseType={q.caseType} summary={s} className="mt-4" />}
                    {s.items.length === 0 ? (
                      <EmptyState icon="parts" title={t('emptyPartsTitle')} body={t('emptyPartsBody')} />
                    ) : (
                      <table className="tnum mt-4 w-full text-sm [overflow-wrap:anywhere]">
                        <thead>
                          <tr className="text-left text-zinc-500">
                            <th className="pb-2 font-normal">{t('colItem')}</th>
                            <th className="pb-2 text-right font-normal">{t('colQty')}</th>
                            {showPrices && <th className="pb-2 text-right font-normal">{t('colPrice')}</th>}
                          </tr>
                        </thead>
                        <tbody>
                          {s.items.map((i) => (
                            <tr key={i.comp.id} className="border-t border-zinc-200/80">
                              <td className="py-2 pr-2">{l(i.comp.name)}</td>
                              <td className="whitespace-nowrap py-2 text-right">
                                {i.qty} {l(i.comp.unit)}{lang === 'en' && i.qty > 1 ? 's' : ''}
                              </td>
                              {showPrices && (
                                <td className="py-2 pl-3 text-right text-zinc-500">
                                  {i.subtotal !== null ? `${CURRENCY} ${formatMoney(i.subtotal)}` : t('priceTbd')}
                                </td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr className="border-t border-ink">
                            <td className="pt-3 font-medium" colSpan={showPrices ? 2 : 1}>
                              {t('total')}
                            </td>
                            <td className="pt-3 text-right font-display text-sm sm:text-base font-semibold">
                              {s.total !== null ? `${CURRENCY} ${formatMoney(s.total)}` : t('priceTbd')}
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    )}
                  </article>
                );
              })}
              <div className="flex items-center gap-3 border-t border-zinc-200/80 pt-4">
                <Logo className="h-9 w-auto shrink-0" />
                <p className="text-xs leading-[1.6] text-zinc-500"><span className="font-medium text-ink">{COMPANY}</span><br />{t('summaryNote')}</p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 border-t border-zinc-200/80 px-4 py-4 pb-[max(16px,env(safe-area-inset-bottom))] sm:px-6">
          {/* 攤位平板複製了也帶不走 / copying is no use on a shared tablet */}
          {quotes.length > 0 && !onNext && (
            <button
              type="button"
              onClick={copy}
              className="ui min-h-11 rounded-full border border-zinc-200/80 bg-surface px-4 text-sm font-medium hover:border-zinc-300 hover:bg-zinc-50 active:bg-zinc-100"
            >
              {copied ? t('copied') : t('copy')}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="ui min-h-11 rounded-full border border-zinc-200/80 bg-surface px-4 text-sm font-medium hover:border-zinc-300 hover:bg-zinc-50 active:bg-zinc-100"
          >
            {t('keepEditing')}
          </button>
          {onNext ? (
            <button
              type="button"
              onClick={onNext}
              className="ui ml-auto min-h-11 rounded-full bg-ink px-5 text-sm font-medium text-on-ink hover:bg-zinc-800 active:scale-[0.98]"
            >
              {t('nextCustomer')}
            </button>
          ) : quotes.length > 0 && (
            <button
              type="button"
              onClick={onStartOver}
              className="ui ml-auto min-h-11 rounded-full px-4 text-sm text-zinc-500 hover:bg-zinc-100 hover:text-ink active:bg-zinc-200"
            >
              {t('startOver')}
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
