import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316', // Vibrant Warm Saffron
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        civic: {
          emerald: '#059669',
          navy: '#0f172a',
          indigo: '#4338ca',
          card: '#ffffff',
          bg: '#f8fafc',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-telugu)', 'sans-serif'],
        telugu: ['var(--font-telugu)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
