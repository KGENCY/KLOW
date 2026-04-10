import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          mint: '#3EE2B0',
          mintBg: '#E8F9F3',
          mintSoft: '#D6F5E8',
          mintInk: '#0E8A66',
          coral: '#FF6B6B',
          saleRed: '#FF5A5F',
          coralBg: '#FFEEEE',
          coralInk: '#C13F3F',
        },
        surface: {
          white: '#FFFFFF',
          gray: '#F8F9FA',
          cream: '#F6F3EC',
          sand: '#EFEAE0',
          stone: '#E6DFD0',
          line: '#EEEEEE',
          lineSoft: '#EBE6DA',
          lineStrong: '#D9D2C0',
        },
        text: {
          black: '#1A1A1A',
          gray: '#666666',
          light: '#999999',
          muted: '#8A8580',
        },
      },
      fontFamily: {
        sans: [
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Roboto',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
export default config;
