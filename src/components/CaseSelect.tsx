import { CASE_TYPES, type CaseType } from '../config/components';
import { BOOTH } from '../config/booth';
import { CONTACT } from '../config/contact';
import { useT } from '../i18n/LanguageContext';
import { hasLeadGate } from '../lib/lead';
import { useTheme } from '../lib/theme';
import { BuildingArt } from './Buildings';
import { Steps } from './Steps';
import GlareHover from './vendor/glare-hover';

export function CaseSelect({ onPick }: { onPick: (c: CaseType) => void }) {
  const { t } = useT();
  const { night } = useTheme();
  const cases: { id: CaseType; title: string; desc: string }[] = [
    { id: 'residential', title: t('residential'), desc: t('residentialDesc') },
    { id: 'commercial', title: t('commercial'), desc: t('commercialDesc') },
  ];
  return (
    <main>
      {/* 天空一路接到卡片後面，和官網首屏同一片天 / the same sky as the main website, running behind the cards */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-top via-sky-mid to-canvas">
        <Clouds night={night} />
        <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-4 sm:px-6 sm:pb-20 sm:pt-6">
          <Steps current={2} className="flex xl:hidden" />
          <h1 className="mt-6 max-w-[21ch] font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink sm:mt-8 sm:text-5xl">{t('heroTitle')}</h1>
          <p className="mt-3 max-w-xl text-base leading-[1.6] text-zinc-700 sm:mt-4 sm:text-lg">
            {t('heroSub')} {!hasLeadGate() && t('heroFree')}
          </p>
          <h2 className="mt-7 font-display text-lg font-semibold tracking-[-0.02em] sm:mt-10 sm:text-xl">{t('chooseTitle')}</h2>
          <div className="mt-3 grid gap-4 sm:mt-4 sm:grid-cols-2 sm:gap-6">
        {cases.map(({ id, title, desc }, i) => {
          const [min, max] = CASE_TYPES[id].kwpRange;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onPick(id)}
              style={{ animationDelay: `${0.06 * i}s` }}
              className="rise-in ui group flex min-h-11 flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-surface text-left hover:-translate-y-0.5 hover:border-zinc-300 active:translate-y-0 active:bg-zinc-50"
            >
              <GlareHover width="100%" borderRadius="0" glareOpacity={0.45} glareSize={36} transitionDuration={900} rimGlint={false} style={{ border: 0 }}>
                <div className="h-44 w-full overflow-hidden sm:aspect-[328/215] sm:h-auto">
                  <BuildingArt caseType={id} mode={night ? 'night' : 'day'} />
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
                  className="ui grid h-11 w-11 shrink-0 place-items-center rounded-full border border-zinc-200/80 text-ink group-hover:border-ink group-hover:bg-ink group-hover:text-on-ink"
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
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 pt-2 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">{t('introTitle')}</h2>
          <ol className="mt-4 space-y-3">
            {[t('intro1'), t('intro2'), t('intro3')].map((text, i) => (
              <li key={i} className="flex gap-3 leading-[1.6]">
                <span className="tnum font-semibold text-amber-deep">{i + 1}</span>
                {text}
              </li>
            ))}
          </ol>
        </div>
        <div className="divide-y divide-zinc-200/80 text-sm leading-[1.6] text-zinc-600 lg:pt-1">
          <p className="pb-4">{t('estimateNote')}</p>
          {/* 公寓和小店屋不能直接照選 / condo and small-shop owners shouldn't assume an option fits */}
          <p className="py-4">{t('condoNote')}</p>
          <p className="pt-4">
            {t('smallShopNote')}{' '}
            {!BOOTH && (
              <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-medium text-ink underline decoration-zinc-400 underline-offset-4 hover:decoration-ink">
                {t('askUs')}
              </a>
            )}
          </p>
        </div>
      </section>
    </main>
  );
}

const CLOUD = 'M-30 0C-31-7-22-10-17-7C-14-17 3-19 7-9C15-13 25-8 23 0Z';
// 越窄的畫面文字佔得越寬，所以分三批出現，星星才不會落在字上 / narrower screens show fewer stars, so none sits on the text
const STARS: [string, number[][]][] = [
  ['', [[1130, 30], [1240, 18], [1428, 118]]],
  ['hidden lg:inline', [[820, 18], [930, 24], [1010, 160], [1230, 210], [1390, 48], [1420, 176]]],
  ['hidden xl:inline', [[90, 60], [210, 128], [150, 200], [330, 22], [590, 28], [700, 14]]],
];
function Clouds({ night }: { night: boolean }) {
  return (
    <svg viewBox="0 0 1440 240" preserveAspectRatio="xMaxYMin slice" className="absolute inset-x-0 top-0 hidden h-60 w-full overflow-visible sm:block" fill={night ? '#4A5C8C' : '#fff'} aria-hidden="true">
      <radialGradient id="landing-sun"><stop offset="0" stopColor={night ? '#9DB6F5' : '#FFE2A0'} stopOpacity={night ? 0.5 : 0.9} /><stop offset="1" stopColor={night ? '#7F9BE6' : '#FFE9BE'} stopOpacity="0" /></radialGradient>
      {/* 平板寬度時移到右上角，不擋標題 / tucked into the corner below lg so it never sits behind the headline */}
      <g className="-translate-y-[62px] translate-x-[84px] lg:translate-x-0 lg:translate-y-0">
        <circle cx="1290" cy="110" r="190" fill="url(#landing-sun)" />
        <circle cx="1290" cy="110" r={night ? 24 : 22} fill={night ? '#F6F1DF' : '#FBBF24'} />
        {night && <g fill="#D9D2BC"><circle cx="1283" cy="103" r="5.4" /><circle cx="1298" cy="113" r="4" /><circle cx="1285" cy="120" r="3" /></g>}
      </g>
      {night && STARS.map(([show, dots]) => (
        <g key={show} className={show} fill="#F4F1E4">{dots.map(([x, y], n) => <circle key={x} cx={x} cy={y} r={1 + (n % 3) * 0.5} opacity={0.5 + (n % 4) * 0.13} />)}</g>
      ))}
      {[[1050, 70, 1.5, 0.8], [1180, 176, 2, 0.85], [60, 150, 1.8, 0.75]].map(([x, y, k, o]) => (
        <path key={x} className={x === 1180 ? 'hidden lg:inline' : ''} transform={`translate(${x} ${y}) scale(${k})`} opacity={o} d={CLOUD} />
      ))}
    </svg>
  );
}
