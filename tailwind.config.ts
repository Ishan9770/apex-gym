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
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8C84A',
          dim: '#A8892A',
          pale: '#F5E07A',
        },
        obsidian: '#0A0A0A',
        surface: {
          DEFAULT: '#111111',
          2: '#181818',
          3: '#222222',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        display: ['"Bebas Neue"', '"Impact"', '"Arial Black"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F5E07A 50%, #A8892A 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
