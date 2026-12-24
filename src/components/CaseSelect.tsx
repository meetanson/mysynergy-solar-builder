import { CASE_TYPES, type CaseType } from '../config/components';
import { useT } from '../i18n/LanguageContext';
import { BuildingArt } from './Buildings';
import GlareHover from './vendor/glare-hover';

export function CaseSelect({ onPick }: { onPick: (c: CaseType) => void }) {
  const { t } = useT();
  const cases: { id: CaseType; title: string; desc: string }[] = [
    { id: 'residential', title: t('residential'), desc: t('residentialDesc') },
    { id: 'commercial', title: t('commercial'), desc: t('commercialDesc') },
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 sm:pb-24 sm:pt-12">
      <h1 className="max-w-[16ch] font-display text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-5xl">{t('chooseTitle')}</h1>
      <p className="mt-3 max-w-xl text-sm leading-[1.6] text-zinc-600 sm:mt-4 sm:text-base">{t('chooseSub')}</p>
      <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6">
        {cases.map(({ id, title, desc }, i) => {
          const [min, max] = CASE_TYPES[id].kwpRange;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onPick(id)}
              style={{ animationDelay: `${0.06 * i}s` }}
              className="rise-in ui group flex min-h-11 flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white text-left hover:-translate-y-0.5 hover:border-zinc-300 active:translate-y-0 active:bg-zinc-50"
            >
              <GlareHover width="100%" borderRadius="0" glareOpacity={0.45} glareSize={36} transitionDuration={900} rimGlint={false} style={{ border: 0 }}>
                <div className="h-44 w-full overflow-hidden sm:aspect-[328/215] sm:h-auto">
                  <BuildingArt caseType={id} />
                </div>
              </GlareHover>
              <div className="flex flex-1 items-end justify-between gap-4 p-4 sm:p-6">
                <div className="min-w-0">
                  <div className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{title}</div>
                  <div className="mt-2 text-sm leading-[1.6] text-zinc-600">{desc}</div>
                  <div className="tnum mt-3 inline-block rounded-full border border-amber-line bg-amber-soft px-3 py-1 text-sm font-medium text-amber-deep">
                    {t('rangeLabel', { min, max })}
                  </div>
                </div>
                <span
                  className="ui grid h-11 w-11 shrink-0 place-items-center rounded-full border border-zinc-200/80 text-ink group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <path d="M7 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </button>
          );
        })}
      </div>
      {/* 公寓不能直接選住家 / condo owners shouldn't assume the home option fits */}
      <p className="mt-6 max-w-2xl text-sm leading-[1.6] text-zinc-600">{t('condoNote')}</p>
    </section>
  );
}
