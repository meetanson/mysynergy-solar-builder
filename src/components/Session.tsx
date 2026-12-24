import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import App from '../App';
import { BOOTH, COUNTDOWN_S, IDLE_MS } from '../config/booth';
import { useT } from '../i18n/LanguageContext';
import { forgetLeadStep } from '../lib/lead';
import { useDialog } from '../lib/useDialog';
import { clearStoredQuotes } from '../state/quoteStorage';

/** 只清畫面上看得到的東西；還沒送出的名單留著，連上網路後會補送 / unsent leads stay queued */
function wipe() {
  forgetLeadStep();
  clearStoredQuotes();
}
if (BOOTH) {
  wipe();
  history.scrollRestoration = 'manual'; // 重新整理後回到頂端，不停在上一位的位置 / start at the top after a reload
}

/** 一位客人一個 session，換人時整個 App 重新開始 / one customer per session; the whole app restarts for the next */
export function Session() {
  const { setLang } = useT();
  const [session, setSession] = useState(0);
  const [ask, setAsk] = useState<'confirm' | 'idle' | null>(null);
  const [left, setLeft] = useState(COUNTDOWN_S);
  const last = useRef<number | null>(null); // null = 沒人用過，不必清 / untouched since the last customer
  const asking = useRef(ask);
  asking.current = ask;

  const next = useCallback(() => {
    wipe();
    setLang('zh');
    setAsk(null);
    last.current = null;
    setSession((n) => n + 1);
  }, [setLang]);

  const stay = useCallback(() => {
    last.current = Date.now();
    setAsk(null);
  }, []);

  useEffect(() => {
    if (!BOOTH) return;
    // 用時間差計算，平板睡眠後醒來也正確 / measured by the clock, so it holds after the tablet sleeps
    const check = () => {
      if (last.current === null) return;
      const over = Date.now() - last.current - IDLE_MS;
      if (over < 0) return;
      const remain = COUNTDOWN_S - Math.floor(over / 1000);
      if (remain <= 0) return next();
      setLeft(remain);
      setAsk('idle');
    };
    const touch = () => {
      check(); // 醒來後的第一下要先清空，不能讓上一位的畫面留著 / a first tap after sleep must not revive the old session
      if (asking.current !== 'idle' && (last.current === null || Date.now() - last.current < IDLE_MS)) last.current = Date.now();
    };
    const timer = window.setInterval(check, 1000);
    const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
    events.forEach((e) => window.addEventListener(e, touch, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', check);
    return () => {
      window.clearInterval(timer);
      events.forEach((e) => window.removeEventListener(e, touch, { capture: true }));
      document.removeEventListener('visibilitychange', check);
    };
  }, [next]);

  return (
    <>
      <App key={session} onNext={BOOTH ? () => setAsk('confirm') : undefined} />
      <AnimatePresence>{ask && <NextDialog key={ask} idle={ask === 'idle'} left={left} onNext={next} onStay={stay} />}</AnimatePresence>
    </>
  );
}

function NextDialog({ idle, left, onNext, onStay }: { idle: boolean; left: number; onNext: () => void; onStay: () => void }) {
  const { t } = useT();
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, true, onStay);
  return (
    <motion.div className="fixed inset-0 z-[70] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
      <div className="absolute inset-0 bg-black/60" onClick={onStay} aria-hidden="true" />
      <div ref={ref} role="alertdialog" aria-modal="true" aria-labelledby="next-title" aria-describedby="next-body" className="relative w-full max-w-md rounded-2xl border border-zinc-200/80 bg-surface p-6">
        <h2 id="next-title" className="font-display text-xl font-semibold tracking-[-0.02em]">{t(idle ? 'idleTitle' : 'nextTitle')}</h2>
        <p id="next-body" className="tnum mt-2 text-base leading-[1.6] text-zinc-600">{idle ? t('idleBody', { n: left }) : t('nextBody')}</p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
          {/* 閒置時主要按鈕是「繼續」，換人時是「下一位」 / the main button matches why the dialog opened */}
          {(idle ? [onStay, onNext] : [onNext, onStay]).map((run, i) => (
            <button
              key={i}
              type="button"
              onClick={run}
              className={`ui min-h-[52px] flex-1 rounded-full px-5 text-base font-semibold active:scale-[0.98] ${i === 0 ? 'bg-ink text-on-ink hover:bg-zinc-800' : 'border border-zinc-300 bg-surface hover:bg-zinc-50 active:bg-zinc-100'}`}
            >
              {t(run === onNext ? 'nextCustomer' : idle ? 'idleStay' : 'nextCancel')}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
