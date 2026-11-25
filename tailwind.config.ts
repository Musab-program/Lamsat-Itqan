import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#f4f7f5',
          100: '#e6eee9',
          200: '#cadbd1',
          300: '#a1bfae',
          400: '#729b84',
          500: '#4f7a63',
          600: '#3a5f4b',
          700: '#2d4b3b',
          800: '#22382c',
          900: '#17261e',
          950: '#0d1611',
        },
        bronze: {
          50: '#fbf8f1',
          100: '#f5ecd9',
          200: '#e8d4ac',
          300: '#dab97a',
          400: '#cca156',
          500: '#b8893c',
          600: '#9c6e2b',
          700: '#7e5523',
          800: '#674521',
          900: '#55391e',
        },
        stonebg: {
          50: '#faf9f6',
          100: '#f4f1ea',
          200: '#e8e3d8',
        },
      },
      fontFamily: {
        sans: ['var(--font-ibm-arabic)', 'system-ui', 'sans-serif'],
        display: ['var(--font-tajawal)', 'var(--font-ibm-arabic)', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(13, 22, 17, 0.14), 0 4px 6px -2px rgba(13, 22, 17, 0.06)',
        'luxury-hover': '0 20px 45px -15px rgba(13, 22, 17, 0.24), 0 8px 14px -4px rgba(13, 22, 17, 0.10)',
        'bronze-glow': '0 12px 32px -8px rgba(184, 137, 60, 0.35)',
      },
    },
  },
  plugins: [],
};
export default config;
