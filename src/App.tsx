import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { lazy, Suspense, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { CaseSelect } from './components/CaseSelect';
import { CheckoutBar } from './components/CheckoutBar';
import { FlyToCart, type Flyer } from './components/FlyToCart';
import { Footer } from './components/Footer';
import { LangToggle, Logo, NextButton, QuoteButton, ThemeToggle } from './components/Header';
import { ImpactPanel } from './components/ImpactPanel';
import { QuoteSummary } from './components/QuoteSummary';
import { RebateNote } from './components/RebateNote';
import { WorkbenchSkeleton } from './components/Skeleton';
import { Steps } from './components/Steps';
import { COMPANY, SITE, SSM } from './config/contact';
import { Toast, type ToastAction } from './components/Toast';
import { LeadGate } from './components/LeadGate';
import { useT } from './i18n/LanguageContext';
import { summarize } from './lib/calc';
import { computeImpact } from './lib/impact';
import { flushLeads, hasLeadGate } from './lib/lead';
import { useTheme, withTheme } from './lib/theme';
import { useBackClose } from './lib/useBackClose';
import { useDialog } from './lib/useDialog';
import { useBuild } from './state/useBuild';

const loadWorkbench = () => import('./Workbench');
const Workbench = lazy(loadWorkbench);

function ImpactSheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  const { t } = useT();
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, open, onClose);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-40 flex items-end lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={t('impactTitle')}
            className="relative max-h-[85vh] w-full overflow-y-auto rounded-t-2xl border border-zinc-200/80 bg-surface px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3"
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            exit={{ y: 24 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-zinc-200" aria-hidden="true" />
            <div className="flex items-center justify-between gap-3 pb-4">
              <h2 className="font-display text-lg font-semibold tracking-[-0.02em]">{t('impactTitle')}</h2>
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
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** onNext 只有展覽模式才有 / onNext is set in booth mode only */
export default function App({ onNext }: { onNext?: () => void }) {
  const { t, lang } = useT();
  const reduce = useReducedMotion();
  const { picked } = useTheme();
  const [state, dispatch] = useBuild();
  const { caseType, qty, quotes, bill, auto } = state;

  const stageRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLButtonElement>(null);
  const [flyers, setFlyers] = useState<Flyer[]>([]);
  const [bump, setBump] = useState(0);
  const [toast, setToast] = useState<{ message: string; action?: ToastAction } | null>(null);
  const toastTimer = useRef<number>();
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [impactOpen, setImpactOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [leadDone, setLeadDone] = useState(() => {
    if (!hasLeadGate()) return true;
    try {
      const flag = localStorage.getItem('mysynergy-lead');
      return Boolean(flag) && flag !== 'preview'; // Also recognize the original saved lead format.
    } catch {
      return false;
    }
  });

  // 拉滑桿時先讓滑桿跟手，房子和圖表隨後更新 / the slider stays with the finger; the scene and charts follow
  const parts = useDeferredValue(qty);
  const usage = useDeferredValue(bill);
  const summary = useMemo(() => (caseType ? summarize(caseType, parts) : null), [caseType, parts]);
  const impact = useMemo(() => (caseType && summary ? computeImpact(summary, caseType, usage) : null), [caseType, summary, usage]);

  // 上次斷網沒送到的名單，連上後補送 / resend leads that were waiting for a connection
  useEffect(() => {
    const go = () => void flushLeads();
    go();
    window.addEventListener('online', go);
    return () => window.removeEventListener('online', go);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [caseType, leadDone]);

  // 首頁看完之前先抓好組裝頁，選了地點就不用等 / fetch the build page while the visitor reads, so picking a site does not wait
  useEffect(() => {
    const id = window.setTimeout(() => void loadWorkbench().catch(() => {}), 1500);
    return () => window.clearTimeout(id);
  }, []);

  const showToast = useCallback((message: string, undo?: () => void) => {
    window.clearTimeout(toastTimer.current);
    const action = undo && { label: t('undo'), run: () => { undo(); setToast(null); } };
    setToast({ message, action });
    toastTimer.current = window.setTimeout(() => setToast(null), undo ? 7000 : 1800);
  }, [t]);

  const finishSubmit = useCallback(() => {
    setBump((b) => b + 1);
    setToast(null);
    quoteRef.current?.focus({ preventScroll: true }); // 關閉報價單後焦點回到這裡 / focus returns here on close
    setSummaryOpen(true);
    setSubmitting(false);
  }, []);

  const submit = () => {
    if (submitting || !summary || summary.items.length === 0) return;
    setSubmitting(true);
    dispatch({ type: 'addQuote' });
    const s = stageRef.current?.getBoundingClientRect();
    const q = quoteRef.current?.getBoundingClientRect();
    if (reduce || !s || !q) {
      finishSubmit();
      return;
    }
    const n = Math.min(7, Math.max(3, summary.items.length + 2));
    const base = Date.now();
    setFlyers(
      Array.from({ length: n }, (_, i) => ({
        id: base + i,
        sx: s.left + s.width * (0.25 + 0.5 * (i / Math.max(1, n - 1))),
        sy: s.top + s.height * 0.5,
        tx: q.left + q.width / 2 - 8,
        ty: q.top + q.height / 2 - 12,
        delay: i * 0.05,
      })),
    );
    setTimeout(finishSubmit, 750 + n * 50);
  };

  const applyRecommended = () => {
    if (!caseType) return;
    dispatch({ type: 'match' });
    // 已經手動配過的內容可以復原 / a hand-made build can be brought back
    showToast(t('toastRecommended'), Object.keys(qty).length > 0 ? () => dispatch({ type: 'restore', qty, quotes }) : undefined);
  };

  const closeSummary = useCallback(() => setSummaryOpen(false), []);
  const closeImpact = useCallback(() => setImpactOpen(false), []);
  const removeFlyer = useCallback((id: number) => setFlyers((f) => f.filter((x) => x.id !== id)), []);
  const step = summaryOpen && quotes.length > 0 ? 4 : !leadDone ? 1 : caseType ? 3 : 2;
  const backToCases = () => dispatch({ type: 'setCase', caseType: null });
  useBackClose(caseType !== null, backToCases);
  useBackClose(summaryOpen, closeSummary);
  useBackClose(impactOpen, closeImpact);

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink">
      <header className="sticky top-0 z-20 border-b border-zinc-200/80 bg-canvas">
        <div className="mx-auto flex h-16 max-w-workbench items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={backToCases}
            aria-label={caseType ? `${t('appName')}: ${t('changeCase')}` : t('appName')}
            className="ui flex min-h-11 min-w-0 items-center gap-3 rounded-lg pr-2 hover:bg-zinc-100 active:bg-zinc-200/70"
          >
            <Logo className="h-9 w-auto shrink-0" />
            <span className="hidden truncate font-display text-base font-semibold tracking-[-0.02em] sm:block">{t('appName')}</span>
          </button>
          <Steps current={step} className="mx-auto hidden xl:flex" />
          <div className="ml-auto flex items-center gap-2 xl:ml-0">
            {caseType && (
              <button
                type="button"
                onClick={backToCases}
                className={`ui hidden min-h-11 items-center rounded-full px-3 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-ink active:bg-zinc-200/70 ${onNext ? 'lg:inline-flex' : 'sm:inline-flex'}`}
              >
                {t('changeCase')}
              </button>
            )}
            {!caseType && !onNext && (
              <a href={withTheme(SITE[lang], picked)} className="ui hidden min-h-11 items-center rounded-full px-3 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-ink active:bg-zinc-200/70 sm:inline-flex">
                {t('mainSite')}
              </a>
            )}
            <LangToggle />
            <ThemeToggle />
            {onNext && <NextButton onClick={onNext} />}
            <QuoteButton ref={quoteRef} count={quotes.length} bump={bump} onClick={() => setSummaryOpen(true)} />
          </div>
        </div>
      </header>

      {!leadDone && <Steps current={step} className="mx-auto flex max-w-5xl justify-center px-4 pt-3 sm:justify-start sm:px-6 sm:pt-5 xl:hidden" />}

      {!leadDone ? (
        <LeadGate onDone={() => setLeadDone(true)} />
      ) : (
        !caseType || !summary || !impact ? (
          <div key="choose" className="fade-in">
            <CaseSelect onPick={(c) => dispatch({ type: 'setCase', caseType: c })} />
          </div>
        ) : (
          <main
            key={caseType}
            className="fade-in mx-auto max-w-workbench px-4 sm:px-6"
          >
            <Suspense fallback={<WorkbenchSkeleton />}>
              <Workbench
                caseType={caseType}
                summary={summary}
                impact={impact}
                qty={parts}
                bill={bill}
                auto={auto}
                dispatch={dispatch}
                stageRef={stageRef}
                applyRecommended={applyRecommended}
                backToCases={backToCases}
              />
            </Suspense>
          </main>
        )
      )}

      {leadDone && summary && impact && <CheckoutBar submitting={submitting} summary={summary} impact={impact} onSubmit={submit} onOpenImpact={() => setImpactOpen(true)} />}
      {impact && summary && caseType && (
        <ImpactSheet open={impactOpen} onClose={closeImpact}>
          <p className="mb-4 text-sm font-medium">{t('sumCover', { v: Math.round(impact.coverage * 100) })}</p>
          <ImpactPanel impact={impact} caseType={caseType} />
          <RebateNote caseType={caseType} summary={summary} className="mt-4" />
        </ImpactSheet>
      )}
      {leadDone && caseType ? (
        <footer className="mx-auto -mt-36 max-w-5xl px-4 pb-32 text-center text-xs font-medium text-zinc-500 sm:px-6 lg:-mt-24 lg:pb-28">{COMPANY} <span className="whitespace-nowrap">{t('regNo', { n: SSM })}</span></footer>
      ) : (
        <Footer />
      )}
      <FlyToCart flyers={flyers} onDone={removeFlyer} />
      <Toast message={toast?.message ?? null} action={toast?.action} />
      <AnimatePresence>
        {summaryOpen && (
          <QuoteSummary
            quotes={quotes}
            selectionEmpty={!summary || summary.items.length === 0}
            onClose={closeSummary}
            onNext={onNext}
            onStartOver={() => {
              dispatch({ type: 'startOver' });
              setSummaryOpen(false);
              showToast(t('toastCleared'), () => dispatch({ type: 'restore', qty, quotes }));
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
