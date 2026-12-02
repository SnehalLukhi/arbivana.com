/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Light theme semantic tokens
        surface: { DEFAULT: '#FFFFFF', alt: '#FAF7F5', sunk: '#F6F2EF' },
        line: { DEFAULT: '#ECE6E2', strong: '#D9D2CD' },
        strong: '#14110F', // headings
        body: '#3D3835', // body copy
        muted: '#6B6460', // secondary copy
        // Brand: vivid values for fills/graphics, deep values for text, links and small icons on light surfaces
        coral: { DEFAULT: '#FF5A4E', deep: '#C73329', dark: '#A82A21', tint: '#FDECEA' },
        amber: { DEFAULT: '#FFB547', deep: '#9A5208', tint: '#FFF3DF' },
        rose: { DEFAULT: '#FF8F7A' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,16,14,.06), 0 12px 32px -12px rgba(20,16,14,.12)',
        'card-hover': '0 1px 2px rgba(20,16,14,.06), 0 18px 40px -14px rgba(199,51,41,.22)',
        nav: '0 1px 2px rgba(20,16,14,.05), 0 10px 30px -12px rgba(20,16,14,.16)',
        'tint-coral': '0 0 0 1px rgba(255,90,78,.28), 0 10px 28px -8px rgba(255,90,78,.38)',
        lg: '0 2px 4px rgba(20,16,14,.05), 0 10px 24px -8px rgba(20,16,14,.14)',
        xl: '0 2px 4px rgba(20,16,14,.05), 0 16px 36px -10px rgba(20,16,14,.16)',
        '2xl': '0 2px 6px rgba(20,16,14,.06), 0 28px 60px -20px rgba(20,16,14,.20)',
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'spin-slow': 'spin 40s linear infinite',
        'pulse-soft': 'pulseSoft 3.2s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.06)' },
        },
      },
    },
  },
  plugins: [],
}
