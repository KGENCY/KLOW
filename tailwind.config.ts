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
          coral: '#FF6B6B',
        },
        surface: {
          white: '#FFFFFF',
          gray: '#F8F9FA',
          line: '#EEEEEE',
        },
        text: {
          black: '#1A1A1A',
          gray: '#666666',
          light: '#999999',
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
