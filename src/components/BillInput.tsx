import { useState } from 'react';
import { IMPACT, type CaseType } from '../config/components';
import { useT } from '../i18n/LanguageContext';
import { formatMoney } from '../lib/calc';
import { TextureButton } from './vendor/texture-button';

interface Props {
  caseType: CaseType;
  bill: number;
  auto: boolean;
  onChange: (bill: number) => void;
  onRecommend: () => void;
}

export function BillInput({ caseType, bill, auto, onChange, onRecommend }: Props) {
  const { t } = useT();
  const cfg = IMPACT[caseType];
  const [min, max] = cfg.billRange;
  const clamp = (v: number) => Math.min(max, Math.max(min, Math.round(v)));
  const [draft, setDraft] = useState<string | null>(null);
  const pct = ((bill - min) / (max - min)) * 100;

  return (
    <section aria-labelledby="bill-q">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="min-w-0 basis-full sm:flex-1">
          <h2 id="bill-q" className="font-display text-lg font-semibold tracking-[-0.02em]">
            {t('billQ')}
          </h2>
          <p className="tnum mt-2 text-sm leading-[1.6] text-zinc-600">{t('billNote', { tariff: cfg.tariff.toFixed(2), kwh: formatMoney(Math.round(bill / cfg.tariff)) })}</p>
          {caseType === 'commercial' && <p className="mt-1 text-sm leading-[1.6] text-zinc-600">{t('voltageNote')}</p>}
        </div>
        <label className="ui tnum flex min-h-12 w-full items-center gap-2 sm:w-auto rounded-xl border border-zinc-200/80 bg-surface px-3 hover:border-zinc-300 focus-within:border-ink focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink">
          <span className="text-sm text-zinc-500">RM</span>
          <input
            id="monthly-bill"
            type="text"
            inputMode="numeric"
            aria-label={t('billLabel')}
            value={draft ?? formatMoney(bill)}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, '').slice(0, 7);
              setDraft(digits);
              if (digits) onChange(clamp(Number(digits)));
            }}
            onFocus={(e) => e.currentTarget.select()}
            onBlur={() => setDraft(null)}
            onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
            className="tnum ml-auto bg-transparent text-right font-display text-2xl font-semibold tracking-[-0.02em] outline-none"
            style={{ width: `${formatMoney(max).length + 0.6}ch` }}
          />
        </label>
      </div>
      <input
        id="monthly-bill-range"
        type="range"
        aria-label={t('billLabel')}
        min={min}
        max={max}
        step={cfg.billStep}
        value={clamp(bill)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="bill-range mt-2 w-full"
        style={{ ['--pct' as string]: `${pct}%` }}
      />
      {/* 沒動過配件時跟著電費自動配；自己加減過才需要按鈕 / follows the bill until a part is changed by hand */}
      {auto ? (
        <p className="mt-1 flex gap-2 text-sm leading-[1.6] text-zinc-600">
          <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-amber" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4.500 10.500l3.500 3.500 7.500-8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          {t('autoNote')}
        </p>
      ) : (
      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
        <TextureButton type="button" onClick={onRecommend} className="tnum w-full text-sm sm:w-auto" innerClassName="px-6">
          {t('emptyCta', { bill: formatMoney(bill) })}
        </TextureButton>
        <p className="min-w-0 basis-full text-sm sm:flex-1 leading-[1.6] text-zinc-600">{t('recommendHint')}</p>
      </div>
      )}
    </section>
  );
}
