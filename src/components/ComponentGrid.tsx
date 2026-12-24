import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  CATEGORY_ICON,
  CATEGORY_ORDER,
  IMPACT,
  BATTERY_USABLE,
  OPTIONAL_CATEGORIES,
  componentsFor,
  type CaseType,
  type Category,
} from '../config/components';
import type { DictKey } from '../i18n/dict';
import { useT } from '../i18n/LanguageContext';
import { round, type Qty } from '../lib/calc';
import { recommendInverter } from '../lib/impact';
import { ComponentCard } from './ComponentCard';
import { Icon } from './Icon';
import { Highlight, HighlightItem } from './vendor/highlight';

interface Props {
  caseType: CaseType;
  qty: Qty;
  kwp: number;
  onInc: (id: string) => void;
  onDec: (id: string) => void;
}

function hintKey(cat: Category, caseType: CaseType): DictKey {
  if (cat === 'inverter') return caseType === 'residential' ? 'hint_inverter_residential' : 'hint_inverter_commercial';
  return `hint_${cat}` as DictKey;
}

export const sectionId = (cat: Category) => `cat-section-${cat}`;

export function ComponentGrid({ caseType, qty, kwp, onInc, onDec }: Props) {
  const { t } = useT();
  const recommendedInv = recommendInverter(caseType, kwp);
  const basicKw = IMPACT[caseType].backupBasicKw;

  return (
    <div>
      {CATEGORY_ORDER.map((cat, index) => {
        const list = componentsFor(caseType, cat);
        if (list.length === 0) return null;
        return (
          <section
            key={cat}
            id={sectionId(cat)}
            aria-labelledby={`cat-${cat}`}
            className={`scroll-mt-36 lg:scroll-mt-24 ${index > 0 ? 'mt-8 border-t border-zinc-200/80 pt-8' : ''}`}
          >
            <div className="mb-2 flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-200/80 text-ink">
                <Icon name={CATEGORY_ICON[cat]} className="h-4 w-4" />
              </span>
              <h2 id={`cat-${cat}`} className="font-display text-lg font-semibold tracking-[-0.02em]">
                {t(`cat_${cat}` as DictKey)}
              </h2>
              {OPTIONAL_CATEGORIES.includes(cat) && <span className="text-sm text-zinc-500">{t('optional')}</span>}
            </div>
            <p className="mb-4 text-sm leading-[1.6] text-zinc-600">{t(hintKey(cat, caseType))}</p>
            <div className="grid gap-3">
              {list.map((c) => (
                <ComponentCard
                  key={c.id}
                  comp={c}
                  qty={qty[c.id] ?? 0}
                  onInc={() => onInc(c.id)}
                  onDec={() => onDec(c.id)}
                  badge={recommendedInv?.id === c.id ? `${t('recommended')} × ${recommendedInv.units}` : undefined}
                  extraChip={c.specs.kwh ? t('gainBackup', { v: round(((c.specs.kwh * BATTERY_USABLE) / basicKw), 1) }) : undefined}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/** Reserve extra space for longer translated labels on narrow phones. */
export function CategoryTabs() {
  const { t } = useT();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Category>('panel');

  // 捲動清單時，分頁跟著標示目前類別 / keep the highlighted tab in step with the list
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current: Category = CATEGORY_ORDER[0];
      for (const cat of CATEGORY_ORDER) {
        const el = document.getElementById(sectionId(cat));
        if (el && el.getBoundingClientRect().top <= line) current = cat;
      }
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? CATEGORY_ORDER[CATEGORY_ORDER.length - 1] : current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <nav aria-label={t('tabsLabel')} className="min-w-0">
      <div className="grid grid-cols-[1fr_1.55fr_1fr_1.25fr] gap-1 sm:grid-cols-4 rounded-xl bg-zinc-100 p-1">
        <Highlight controlledItems click={false} value={active} className="inset-0 rounded-lg border border-zinc-200/80 bg-surface" exitDelay={0}>
        {CATEGORY_ORDER.map((cat) => {
          const on = active === cat;
          return (
            <HighlightItem key={cat} value={cat} className="min-w-0">
            <button
              type="button"
              aria-label={t(`cat_${cat}` as DictKey)}
              aria-current={on ? 'true' : undefined}
              onClick={() => {
                document.getElementById(sectionId(cat))?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
              }}
              className={`ui flex h-full min-h-11 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-0.5 py-1 text-center text-[11px] font-medium leading-tight xl:flex-row xl:gap-2 xl:px-2 lg:text-sm ${
                on
                  ? 'text-ink'
                  : 'text-zinc-600 hover:text-ink active:bg-zinc-200/70'
              }`}
            >
              <Icon name={CATEGORY_ICON[cat]} className="h-4 w-4 shrink-0" />
              <span className="w-full whitespace-normal break-words text-balance xl:w-auto">{cat === 'controller' ? t('controllerTab') : t(`cat_${cat}` as DictKey)}</span>
            </button>
            </HighlightItem>
          );
        })}
        </Highlight>
      </div>
    </nav>
  );
}
