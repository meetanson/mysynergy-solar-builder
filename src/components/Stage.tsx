import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { forwardRef, memo, useCallback, useEffect, useRef, useState } from 'react';
import { CASE_TYPES, PEAK_DERATE, type CaseType } from '../config/components';
import { warningText } from '../i18n/warningText';
import { useT } from '../i18n/LanguageContext';
import { formatMoney, round, type Gain, type Summary } from '../lib/calc';
import type { Impact } from '../lib/impact';
import { fmtTime } from '../lib/impact';
import { scenePower } from '../lib/scenePower';
import { useTheme } from '../lib/theme';
import { useCountUp } from '../lib/useCountUp';
import { BorderBeam } from 'border-beam';
import type { SceneMode } from './Buildings';
import { Tilt } from './Tilt';
import { Highlight, HighlightItem } from './vendor/highlight';
import { SlidingNumber } from './vendor/sliding-number';
import { ApplianceRow } from './ApplianceRow';
import { GainPops, type Pop } from './GainPop';
import { useFmtHours } from './ImpactPanel';
import { Scene as SolarScene } from './Scene';

const Scene = memo(SolarScene);

interface Props {
  caseType: CaseType;
  summary: Summary;
  impact: Impact;
}

/** 數值增減時在舞台上冒出「+0.47 kW」/ spawn "+0.47 kW" pops on the stage when totals change */
function useStagePops(summary: Summary) {
  const prev = useRef(summary);
  const [pops, setPops] = useState<Pop[]>([]);
  useEffect(() => {
    const p = prev.current;
    prev.current = summary;
    const list: Gain[] = [];
    const dPeak = (summary.kwp - p.kwp) * PEAK_DERATE;
    const dOut = summary.inverterKw - p.inverterKw;
    const dStore = summary.batteryKwh - p.batteryKwh;
    if (Math.abs(dPeak) > 1e-6) list.push({ kind: 'peak', value: dPeak });
    if (Math.abs(dOut) > 1e-6) list.push({ kind: 'output', value: dOut });
    if (Math.abs(dStore) > 1e-6) list.push({ kind: 'store', value: dStore });
    if (!list.length || list.length > 2) return; // 一次換很多（例如「幫我配一套」）就不冒 / skip bulk changes
    const base = Date.now();
    setPops((ps) => [...ps.slice(-4), ...list.map((g, i) => ({ ...g, id: base + i + Math.random(), offset: i }))]);
  }, [summary]);
  const drop = useCallback((id: number) => setPops((ps) => ps.filter((x) => x.id !== id)), []);
  return { pops, drop };
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6.5v4.25M10 13.6v.01" strokeLinecap="round" />
    </svg>
  );
}

function KwpInfo() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label={t('kwpInfoLabel')}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setOpen(false)}
        className="ui -my-3 grid h-11 w-11 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-ink active:bg-zinc-200"
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" />
          <path d="M10 9v4.5M10 6.5v.01" strokeLinecap="round" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute right-0 top-8 z-20 w-56 lg:-right-12 rounded-xl border border-zinc-200/80 bg-surface p-3 text-xs leading-[1.6] text-ink"
          >
            {t('kwpInfo')}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

/** 獨立元件：數字跳動時不重畫整個場景 / its own component so the scene does not re-render on every frame */
function CoverageFigure({ value }: { value: number }) {
  return <>{Math.round(useCountUp(value, 0.7))}%</>;
}

export const Stage = forwardRef<HTMLDivElement, Props>(function Stage({ caseType, summary, impact }, ref) {
  const { t } = useT();
  const reduce = useReducedMotion();
  const fmtH = useFmtHours();
  const { night } = useTheme();
  const [mode, setMode] = useState<SceneMode>(night ? 'night' : 'day');
  // 換主題時，畫面的日夜跟著換 / switching the theme switches the scene too
  useEffect(() => setMode(night ? 'night' : 'day'), [night]);
  const power = scenePower(mode, summary, impact);
  const [, max] = CASE_TYPES[caseType].kwpRange;
  const intensity = Math.min(1, summary.kwp / max);
  const warning = summary.warnings[0];
  const { pops, drop } = useStagePops(summary);

  // 配件定下來後流光繞一圈就停，拉滑桿時不跑 / one lap of the beam once the parts settle; off while the slider moves
  const powered = !reduce && (power === 'solar' || power === 'battery');
  const [beam, setBeam] = useState(false);
  useEffect(() => {
    setBeam(false);
    if (!powered) return;
    const on = setTimeout(() => setBeam(true), 500);
    const off = setTimeout(() => setBeam(false), 6500);
    return () => { clearTimeout(on); clearTimeout(off); };
  }, [summary, powered]);
  const caption =
    power === 'needInverter' ? t('sceneNeedInverter')
    : power === 'off' ? t('sceneOff')
    : power === 'solar' ? t('sceneSolar')
    : power === 'grid' ? (mode === 'day' ? t('emptyStage') : t('sceneGrid'))
    : mode === 'outage' ? t('sceneOutage', { h: fmtH(impact.backupBasicH) })
    : impact.batteryHours >= 13.9 ? t('sceneNightAll')
    : t('sceneNight', { time: fmtTime(impact.batteryEnd) });
  const modes: { v: SceneMode; label: string }[] = [
    { v: 'day', label: t('modeDay') },
    { v: 'night', label: t('modeNight') },
    { v: 'outage', label: t('modeOutage') },
  ];

  return (
    <div className="relative lg:h-full">
    <div ref={ref} className="relative flex h-auto min-h-0 flex-col overflow-x-hidden overflow-y-auto rounded-2xl border border-zinc-200/80 bg-surface text-ink lg:h-full">
      <div className="relative z-10 grid grid-cols-[minmax(0,1fr)_auto] gap-3 px-4 pb-3 pt-4 sm:gap-4 sm:px-6 sm:pt-6 short:!pt-4" aria-live="polite">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-zinc-500 sm:text-sm">
            {t('kpiSave')}
            <span className="rounded-md border border-zinc-200/80 px-1.5 py-px text-xs text-zinc-500">{t('estimate')}</span>
          </div>
          <div className="tnum mt-2 flex font-display text-[32px] font-semibold leading-none tracking-[-0.02em] text-amber sm:text-5xl">
            <span>RM&nbsp;</span><SlidingNumber value={impact.savingsRm} />
          </div>
          <div className="tnum mt-2 flex items-center gap-1 text-xs leading-[1.6] text-zinc-500">
            <span>{t('sizeLine', { kwp: round(summary.kwp, 2).toFixed(2), kwh: summary.dailyKwh >= 100 ? formatMoney(Math.round(summary.dailyKwh)) : round(summary.dailyKwh, 1) })}</span>
            <KwpInfo />
          </div>
        </div>
        <div className="tnum w-28 space-y-3 sm:w-36">
          <div>
            <div className="flex items-baseline justify-between gap-2 text-xs text-zinc-500">
              <span>{t('kpiCover')}</span>
              <span className="font-display text-base font-semibold tracking-[-0.02em] text-ink"><CoverageFigure value={impact.coverage * 100} /></span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-zinc-100">
              <motion.div className="h-full w-full origin-left rounded-full bg-amber" initial={false} animate={{ scaleX: impact.coverage }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-500">{t('kpiBackup')}</div>
            {impact.usableKwh > 0 ? (
              <div className="font-display text-base font-semibold tracking-[-0.02em]">{fmtH(impact.backupBasicH)}</div>
            ) : (
              <div className="text-xs text-zinc-500">{t('kpiBackupNone')}</div>
            )}
          </div>
        </div>
      </div>

      <div className="relative h-72 shrink-0 overflow-hidden sm:h-80 lg:h-auto lg:min-h-48 lg:flex-1 lg:shrink short:!min-h-40">
        <Tilt className="h-full w-full" max={4}>
          <Scene caseType={caseType} summary={summary} intensity={intensity} mode={mode} power={power} readout={!warning} />
        </Tilt>
        <div className="absolute inset-x-3 top-3 z-10 flex flex-col items-start gap-1.5 sm:inset-x-4">
          <div role="group" aria-label={t('modeLabel')} className="flex rounded-full bg-surface p-0.5 text-sm">
            <Highlight controlledItems click={false} value={mode} className="inset-0 rounded-full bg-ink" exitDelay={0}>
              {modes.map((m) => (
                <HighlightItem key={m.v} value={m.v}>
                  <button type="button" aria-pressed={mode === m.v} onClick={() => setMode(m.v)} className={`ui min-h-11 rounded-full px-3.5 font-medium lg:min-h-9 ${mode === m.v ? 'text-on-ink' : 'text-zinc-700 hover:text-ink'}`}>
                    {m.label}
                  </button>
                </HighlightItem>
              ))}
            </Highlight>
          </div>
          {warning ? (
            <div role="status" className="flex max-w-md items-start gap-2 rounded-xl border border-amber-line bg-amber-soft px-3 py-2 text-xs leading-[1.6] text-amber-deep sm:text-sm">
              <AlertIcon />
              <span>{warningText(warning, t)}</span>
            </div>
          ) : (
            <p aria-live="polite" className="tnum max-w-[62%] rounded-lg bg-surface/90 px-2.5 py-1 text-xs leading-[1.6] text-ink">
              {caption}
            </p>
          )}
        </div>
        {caseType === 'commercial' && summary.kwp > 0 && (
          <p className="tnum pointer-events-none absolute bottom-2 left-3 rounded-lg bg-surface/90 px-2 py-0.5 text-xs text-zinc-700 sm:left-4">{t('tileNote', { n: CASE_TYPES.commercial.panelsPerTile })}</p>
        )}
      </div>

      <ApplianceRow />
      <GainPops pops={pops} onDone={drop} />
    </div>
      {/* 流光疊在卡片上面，不包住內容：它每格都改 CSS 變數，包住的話整張卡片會跟著重算，手機會頓 */}
      {/* laid over the card, not around it: it animates inherited CSS variables, which would restyle everything inside on every frame */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        <BorderBeam className="h-full" size="md" theme={night ? 'dark' : 'light'} colorVariant="gold" strength={0.75} duration={6} borderRadius={16} active={beam}>
          <div className="h-full" />
        </BorderBeam>
      </div>
    </div>
  );
});
