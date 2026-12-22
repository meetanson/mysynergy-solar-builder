import { BillInput } from './components/BillInput';
import { CategoryTabs, ComponentGrid } from './components/ComponentGrid';
import { ApplianceChips, LoadSim } from './components/ApplianceRow';
import { Stage } from './components/Stage';
import type { Ref } from 'react';
import type { CaseType } from './config/components';
import { useT } from './i18n/LanguageContext';
import type { Qty, Summary } from './lib/calc';
import type { Impact } from './lib/impact';
import type { useBuild } from './state/useBuild';
import { ImpactPanel } from './components/ImpactPanel';

interface Props {
  caseType: CaseType;
  summary: Summary;
  impact: Impact;
  bill: number;
  qty: Qty;
  dispatch: ReturnType<typeof useBuild>[1];
  stageRef: Ref<HTMLDivElement>;
  applyRecommended: () => void;
  backToCases: () => void;
}

export default function Workbench({ caseType, summary, impact, qty, bill, dispatch, stageRef, applyRecommended, backToCases }: Props) {
  const { t } = useT();
  return (
    <LoadSim impact={impact}>
      <div className="lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-8 xl:gap-12">
        <div className="pt-4 lg:[@media(min-height:792px)]:sticky lg:top-16 lg:flex lg:h-[calc(100dvh-152px)] lg:min-h-[640px] lg:flex-col lg:gap-4 lg:self-start lg:pt-8">
          <div className="lg:min-h-0 lg:flex-1">
            <Stage ref={stageRef} caseType={caseType} summary={summary} impact={impact} bill={bill} onRecommend={applyRecommended} />
          </div>
          <div className="hidden lg:block">
            <CategoryTabs />
          </div>
        </div>
        <div className="pb-44 lg:pb-32 lg:pt-8">
          <div className="sticky top-16 z-10 -mx-4 mb-4 border-b border-zinc-200/80 bg-canvas px-4 py-2 lg:hidden">
            <CategoryTabs />
          </div>
          <div className="mb-6 lg:hidden">
            <ApplianceChips />
          </div>
          <BillInput caseType={caseType} bill={bill} onChange={(b) => dispatch({ type: 'setBill', bill: b })} onRecommend={applyRecommended} />
          <div className="my-8 hidden border-t border-zinc-200/80 lg:block" />
          <ImpactPanel impact={impact} caseType={caseType} className="hidden lg:block" />
          <div className="my-8 border-t border-zinc-200/80" />
          <div className="mb-6 flex items-end justify-between gap-4">
            <h1 className="font-display text-2xl font-semibold tracking-[-0.02em]">{t(caseType)}</h1>
            <button
              type="button"
              onClick={backToCases}
              className="ui min-h-11 shrink-0 rounded-full border border-zinc-200/80 bg-white px-4 text-sm text-zinc-600 hover:border-zinc-300 hover:text-ink active:bg-zinc-50 sm:hidden"
            >
              {t('changeCase')}
            </button>
          </div>
          <ComponentGrid
            caseType={caseType}
            qty={qty}
            kwp={summary.kwp}
            onInc={(id) => dispatch({ type: 'inc', id })}
            onDec={(id) => dispatch({ type: 'dec', id })}
          />
        </div>
      </div>
    </LoadSim>
  );
}
