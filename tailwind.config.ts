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
        primary: {
          DEFAULT: '#6200ee',
          50: '#f3e5ff',
          100: '#e1c9ff',
          200: '#ce9eff',
          300: '#ba73ff',
          400: '#a247ff',
          500: '#6200ee',
          600: '#5500cc',
          700: '#4800aa',
          800: '#3b0088',
          900: '#2e0066',
        },
        secondary: '#03dac6',
      },
    },
  },
  plugins: [],
};
export default config;
