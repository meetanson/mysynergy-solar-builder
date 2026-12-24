import { motion } from 'framer-motion';
import { forwardRef } from 'react';
import { useT } from '../i18n/LanguageContext';
import type { Lang } from '../config/components';
import { switchTheme, useTheme } from '../lib/theme';

/** 公司正式 logo，線條取自「Synergy Logo Final.pdf」，不要重畫或改比例。小尺寸省略下面的標語。
 *  Official artwork; the tagline is left out at small sizes. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="86 153 940 511" className={className} fill="currentColor" aria-hidden="true">
      <path d="M389.7 240.9C388.1 241.3 251.2 309.5 244.4 347C239.9 372.1 294.2 371.7 344 394.4C510.2 470.2 226.4 602.4 86.7 662C86.7 662 398.8 471.5 285.8 426.2C250.1 411.9 138.4 381.3 204.8 328C255.4 287.3 389.7 240.9 389.7 240.9M365.8 573.9L375.9 531.5L357.4 455L389.8 461.2L391.7 482C392.3 486.5 392.9 490.8 393.6 495.1C394.2 499.4 394.8 503.8 395.4 508.5L396.2 508.5C399 503.8 401.8 499.4 404.5 495.1C407.3 490.8 410.1 486.5 412.9 482L429.9 455L459.6 455L404.4 531.5L394.3 573.9ZM444.1 573.9L472.5 455L501.4 455L519.2 513.3L524.9 539.5L525.8 539.5C526.5 533.3 527.3 526.2 528.3 518.4C529.3 510.7 530.6 503.2 532.3 496.1L542.1 455L569.2 455L540.8 573.9L511.8 573.9L494.4 515.2L488.5 489.4L487.7 489.4C486.7 495.9 485.8 502.9 484.9 510.5C484 518.1 482.7 525.5 481 532.7L471.2 573.9ZM569.8 573.9L598.1 455L675.4 455L670 477.9L621.1 477.9L615.5 501.2L657.2 501.2L651.7 524.2L610 524.2L603.6 550.8L654.3 550.8L648.8 573.9ZM717 509.7L730.8 509.7C738 509.7 743.9 508.2 748.4 505.2C752.9 502.2 755.8 497.9 757.2 492.2C758.5 486.4 757.6 482.4 754.3 480.2C751.1 478 745.8 476.9 738.6 476.9L724.8 476.9ZM673.3 573.9L701.6 455L746.2 455C754.9 455 762.6 456.1 769.3 458.4C775.9 460.6 780.8 464.4 783.8 469.9C786.8 475.3 787.1 482.7 784.9 492.2C782.7 501.4 778.8 508.9 773.1 514.6C768 519.8 762 523.8 755.1 526.6L771.5 573.9L739.6 573.9L726.7 531.4L711.8 531.4L701.6 573.9ZM843.3 576.1C832.1 576.1 822.4 573.8 814.4 569.3C806.3 564.7 800.7 557.9 797.5 548.8C794.2 539.7 794.2 528.5 797.4 515.1C799.8 505.2 803.5 496.4 808.5 488.7C813.5 481.1 819.4 474.6 826.2 469.2C833 463.9 840.3 459.9 848.2 457.1C856 454.4 864.1 453 872.4 453C881.4 453 888.8 454.5 894.5 457.7C900.2 460.8 904.6 464.3 907.6 468.3L888.4 485.9C886 483.2 883.3 480.9 880.3 479.1C877.2 477.4 873 476.5 867.7 476.5C861.5 476.5 855.6 478 850.1 481C844.6 484 839.8 488.3 835.8 493.9C831.7 499.5 828.8 506.2 826.9 514.1C825 522.2 824.6 529.1 825.7 534.8C826.9 540.5 829.7 544.9 834 547.9C838.4 551 844.4 552.5 852.1 552.5C854.4 552.5 856.7 552.2 859.1 551.6C861.5 551 863.6 550.2 865.3 549.1L870.1 529L850.1 529L855.4 506.6L900.7 506.6L887.6 561.5C882.3 565.5 875.8 568.9 867.9 571.8C860.1 574.7 851.9 576.1 843.3 576.1M930.8 573.9L940.9 531.5L922.4 455L952.4 455L956.7 482C957.3 486.5 957.9 490.8 958.6 495.1C959.2 499.4 959.8 503.8 960.4 508.5L961.2 508.5C964 503.8 966.8 499.4 969.5 495.1C972.3 490.8 975 486.5 977.9 482L994.9 455L1024.6 455L969.4 531.5L959.3 573.9ZM537.5 246.8C619.9 282.5 606.4 259.2 665 329.6C665 329.6 632 237 555.3 219.3C480.1 202 476.3 195.5 445.7 154.1C445.7 154.1 455 211.1 537.5 246.8M649.9 320.6C649.9 320.6 627.7 278.4 572.1 266.7C516.5 255 475.6 212.7 475.6 212.7C475.6 212.7 498.9 258.9 555.3 270.6C611.7 282.2 641.3 309 649.9 320.6M433.2 424.6C433.2 424.6 550.7 339 618.4 334.4C618.4 334.4 594 333.6 584.2 330.6C570.7 326.4 555.5 314.7 548.8 295.4C548.8 295.4 547.9 306 548.6 311.6C541.2 294.3 548.8 281.5 548.8 281.5C512.5 278 475.6 230.5 475.6 230.5C413.9 255.1 293.1 332.1 287.4 336.5L359 321L325.7 347.4L411.5 337.2L385.8 381.6L468.3 369.2C468.3 369.2 438.2 413.2 433.2 424.6M654.3 338.7C614.1 329.8 564.7 365 564.7 365C680.2 355.6 681.7 410.1 681.7 410.1C693.6 391.7 694.6 347.6 654.3 338.7M692.5 346.3C692.5 346.3 715.3 374.9 686.9 419.9C686.9 419.9 737.5 380.8 692.5 346.3M607.1 297.8C606.2 297.4 605.2 297 604.3 296.6C604.2 296.6 604.1 296.5 604 296.5L604 296.5C603.9 296.5 603.9 296.4 603.8 296.4C603.4 297 602.9 297.7 602.5 298.3C602.1 298.9 601.7 299.6 601.2 300.3C601.1 300.4 601.2 300.5 601.3 300.6C601.4 300.7 601.5 300.7 601.7 300.8C602.6 301.3 603.5 301.8 604.4 302.3C605.5 303 606.7 303.6 607.8 304.3C608.3 304.5 608.4 304.9 608.3 305.3C608.3 305.3 608.3 305.4 608.3 305.4C608.2 305.6 608 305.8 607.8 305.9C605.7 307.2 603.6 308.6 601.4 309.9C601.1 310.1 600.8 310.3 600.4 310.5C597.5 312.3 592.8 314.9 592.8 314.9C592.8 314.9 596.6 307.2 597 306.5C597.1 306.5 597.1 306.4 597.1 306.4C597.1 306.3 597.1 306.3 597 306.2C596.4 305.9 595.9 305.6 595.4 305.3L589.9 301.7C589.9 301.5 590 301.4 590.1 301.2C590.2 301.1 590.3 301 590.5 300.9C593.6 298.9 596.8 296.9 599.9 295C581.8 288.5 564.9 287 564.9 287C564.9 287 564.6 316.7 586.8 323.7C609.1 330.7 634.9 317.2 634.9 317.2C626.7 308.5 616.8 302.3 607.1 297.8M597 306.2C596.4 305.9 595.9 305.6 595.4 305.3L597.1 306.4C597.1 306.3 597.1 306.3 597 306.2M601.7 300.8C602.6 301.3 603.5 301.8 604.4 302.3M608.3 305.4C608.2 305.6 608 305.8 607.8 305.9C605.7 307.2 603.6 308.6 601.4 309.9C601.1 310.1 600.8 310.3 600.4 310.5" />
    </svg>
  );
}

export function LangToggle() {
  const { lang, setLang, t } = useT();
  const opts: { v: Lang; label: string }[] = [
    { v: 'en', label: 'EN' },
    { v: 'zh', label: '中' },
    { v: 'ms', label: 'BM' },
  ];
  return (
    <div role="group" aria-label={t('langLabel')} className="flex rounded-full bg-zinc-100 text-sm">
      {opts.map((o) => {
        const on = lang === o.v;
        return (
          <button
            key={o.v}
            type="button"
            onClick={() => setLang(o.v)}
            aria-pressed={on}
            className={`ui relative min-h-11 min-w-11 rounded-full px-3 font-medium ${on ? 'text-on-ink' : 'text-zinc-600 hover:text-ink active:bg-zinc-200/80'}`}
          >
            {on && (
              <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.2, ease: 'easeOut' }} />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** 太陽、月亮主題，圖示和官網同一組 / sun or moon theme, same icons as the main website */
export function ThemeToggle() {
  const { t } = useT();
  const { night } = useTheme();
  return (
    <button
      type="button"
      onClick={() => switchTheme(night ? 'day' : 'night')}
      aria-label={t(night ? 'toDay' : 'toNight')}
      className="ui hidden h-11 w-11 shrink-0 place-items-center rounded-full text-zinc-600 hover:bg-zinc-100 hover:text-ink active:bg-zinc-200/70 min-[360px]:grid"
    >
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {night ? (
          <>
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4" />
          </>
        ) : (
          <path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2Z" />
        )}
      </svg>
    </button>
  );
}

/** 展覽模式：換下一位客人 / booth mode only */
export function NextButton({ onClick }: { onClick: () => void }) {
  const { t } = useT();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t('nextCustomer')}
      className="ui inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full bg-ink text-sm font-medium text-on-ink hover:bg-zinc-800 active:scale-[0.98] md:px-4"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 19.5c.6-3.6 3.2-5.500 6.500-5.500 1.600 0 3 .4 4.100 1.300M15.500 18.500h6M19 15.500l3 3-3 3" />
      </svg>
      <span className="hidden whitespace-nowrap md:inline">{t('nextCustomer')}</span>
    </button>
  );
}

interface QuoteButtonProps {
  count: number;
  bump: number;
  onClick: () => void;
}

export const QuoteButton = forwardRef<HTMLButtonElement, QuoteButtonProps>(function QuoteButton({ count, bump, onClick }, ref) {
  const { t } = useT();
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={t('quoteCount', { n: count })}
      className="ui relative grid h-11 w-11 place-items-center rounded-full border border-zinc-200/80 bg-surface text-ink hover:border-zinc-300 hover:bg-zinc-50 active:bg-zinc-100"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" strokeLinejoin="round" />
        <path d="M14 3v4h4M9 12h6M9 16h4" strokeLinecap="round" />
      </svg>
      {count > 0 && (
        <motion.span
          key={bump}
          initial={{ scale: 0.6 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="tnum absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber px-1 text-xs font-semibold text-on-amber"
        >
          {count}
        </motion.span>
      )}
    </button>
  );
});
