import plugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Primary ink and canvas. Amber is the only chromatic accent. */
        ink: '#09090B',
        navy: '#18181B',
        dusk: '#F4F4F5',
        roof: '#3F3F46',
        amber: {
          DEFAULT: '#D97706',
          bright: '#F59E0B',
          deep: '#92400E',
          soft: '#FFFBEB',
          line: '#FDE68A',
        },
        mist: '#FAFAFA',
        canvas: '#FAFAFA',
        /* Flat daylight behind the house illustrations */
        sky: '#E6F2F8',
        line: '#E4E4E7',
        slate: '#52525B',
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
