import { BillInput } from './components/BillInput';
import { CategoryTabs, ComponentGrid as PartsGrid } from './components/ComponentGrid';
import { ApplianceChips, LoadSim } from './components/ApplianceRow';
import { Stage as SolarStage } from './components/Stage';
import { memo, useCallback, type Ref } from 'react';
import type { CaseType } from './config/components';
import { useT } from './i18n/LanguageContext';
import type { Qty, Summary } from './lib/calc';
import type { Impact } from './lib/impact';
import type { useBuild } from './state/useBuild';
import { ImpactPanel as Panel } from './components/ImpactPanel';
import { RebateNote } from './components/RebateNote';

// 只在結果真的變了才重畫 / redrawn only when the result changes
const Stage = memo(SolarStage);
const ImpactPanel = memo(Panel);
const ComponentGrid = memo(PartsGrid);

interface Props {
  caseType: CaseType;
  summary: Summary;
  impact: Impact;
  bill: number;
  auto: boolean;
  qty: Qty;
  dispatch: ReturnType<typeof useBuild>[1];
  stageRef: Ref<HTMLDivElement>;
  applyRecommended: () => void;
  backToCases: () => void;
}

export default function Workbench({ caseType, summary, impact, qty, bill, auto, dispatch, stageRef, applyRecommended, backToCases }: Props) {
  const { t } = useT();
  const inc = useCallback((id: string) => dispatch({ type: 'inc', id }), [dispatch]);
  const dec = useCallback((id: string) => dispatch({ type: 'dec', id }), [dispatch]);
  return (
    <LoadSim impact={impact}>
      {/* 手機順序：電費 → 成果 → 電器 → 元件；桌機左欄固定舞台 / phone order starts with the bill; desktop pins the stage on the left */}
      <div className="pb-44 pt-4 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:pb-32 lg:pt-0 xl:gap-x-12">
        <div className="lg:col-start-2 lg:row-start-1 lg:pt-8 short:!pt-4">
          <BillInput caseType={caseType} bill={bill} auto={auto} onChange={(b) => dispatch({ type: 'setBill', bill: b })} onRecommend={applyRecommended} />
        </div>
        <div className="mt-4 lg:sticky lg:top-16 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:flex lg:h-[calc(100dvh-152px)] lg:flex-col lg:gap-4 lg:self-start lg:pt-8 short:!gap-3 short:!pt-4">
          <div className="lg:min-h-0 lg:flex-1">
            <Stage ref={stageRef} caseType={caseType} summary={summary} impact={impact} />
          </div>
          <div className="hidden lg:block">
            <CategoryTabs />
          </div>
        </div>
        <div className="min-w-0 lg:col-start-2 lg:row-start-2">
          <div className="mt-4 lg:hidden">
            <ApplianceChips />
          </div>
          <div className="my-8 hidden border-t border-zinc-200/80 lg:block" />
          <ImpactPanel impact={impact} caseType={caseType} className="hidden lg:block" />
          <RebateNote caseType={caseType} summary={summary} className="mt-6 hidden lg:block" />
          <div className="mb-6 mt-8 border-t border-zinc-200/80 lg:my-8" />
          <div className="sticky top-16 z-10 -mx-4 mb-6 border-b border-zinc-200/80 bg-canvas px-4 py-2 sm:-mx-6 sm:px-6 lg:hidden">
            <CategoryTabs />
          </div>
          <div className="mb-6 flex items-end justify-between gap-4">
            <h1 className="font-display text-2xl font-semibold tracking-[-0.02em]">{t(caseType)}</h1>
            <button
              type="button"
              onClick={backToCases}
              className="ui min-h-11 shrink-0 rounded-full border border-zinc-200/80 bg-surface px-4 text-sm text-zinc-600 hover:border-zinc-300 hover:text-ink active:bg-zinc-50 sm:hidden"
            >
              {t('changeCase')}
            </button>
          </div>
          <ComponentGrid
            caseType={caseType}
            qty={qty}
            kwp={summary.kwp}
            onInc={inc}
            onDec={dec}
          />
        </div>
      </div>
    </LoadSim>
  );
}
