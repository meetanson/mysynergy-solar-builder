import plugin from 'tailwindcss/plugin';

/* 日夜兩組色值在 src/index.css / both themes' values live in src/index.css */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Primary ink and canvas. Amber is the only chromatic accent. */
        ink: v('ink'),
        canvas: v('canvas'),
        /* 卡片底色，和放在 ink、琥珀上面的字 / card surface, and text placed on ink or amber */
        surface: v('surface'),
        'on-ink': v('on-ink'),
        'on-amber': '#09090B',
        toast: v('toast'),
        danger: v('danger'),
        line: v('line'),
        slate: v('slate'),
        amber: { DEFAULT: v('amber'), bright: '#F59E0B', deep: v('amber-deep'), soft: v('amber-soft'), line: v('amber-line') },
        zinc: { 50: v('z50'), 100: v('z100'), 200: v('z200'), 300: v('z300'), 400: v('z400'), 500: v('z500'), 600: v('z600'), 700: v('z700'), 800: v('z800') },
        /* 房子後面的天空、頁尾的天空 / sky behind the houses and above the footer */
        sky: { DEFAULT: v('sky'), top: v('sky-top'), mid: v('sky-mid') },
        dusk: { mid: v('dusk-mid'), low: v('dusk-low') },
        /* 頁尾的夜晚，和官網一致 / footer night, same as the main website */
        night: '#0B1730',
      },
      fontFamily: {
        /* 中文用手機和電腦內建的字型，不用下載 / Chinese uses the fonts already on the device */
        display: ['Inter', '"PingFang SC"', '"Microsoft YaHei"', '"Noto Sans SC"', '"Noto Sans CJK SC"', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"PingFang SC"', '"Microsoft YaHei"', '"Noto Sans SC"', '"Noto Sans CJK SC"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        workbench: '1360px',
      },
    },
  },
  plugins: [
    // 桌機／平板橫式但高度不夠 / two-column layout on a short, landscape viewport
    plugin(({ addVariant }) => addVariant('short', '@media (min-width: 1024px) and (max-height: 980px)')),
  ],
};
