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
        // Luxury Manor Olive Palette
        'manor-olive': {
          50: '#f5f7f4',
          100: '#e8ece5',
          200: '#d1d9cb',
          300: '#b0bfa7',
          400: '#8ca180',
          500: '#5C6B4F', // Primary
          600: '#4a563f',
          700: '#3d4734',
          800: '#33392c',
          900: '#2b3126',
        },
        // Warm Terracotta Palette
        'manor-terra': {
          50: '#fdf6f4',
          100: '#fbeae6',
          200: '#f7d5cc',
          300: '#f0b8a7',
          400: '#e69179',
          500: '#C97A63', // Secondary
          600: '#b35d47',
          700: '#964a39',
          800: '#7d3f32',
          900: '#68372d',
        },
        // Brass/Gold Accents
        'manor-brass': {
          50: '#fefaf3',
          100: '#fdf3e0',
          200: '#fae6c1',
          300: '#f5d396',
          400: '#efb95f',
          500: '#D4A574', // Brass accent
          600: '#c8924f',
          700: '#a87642',
          800: '#895f38',
          900: '#6f4e30',
        },
        // Neutral Stone Palette
        'manor-stone': {
          50: '#FAF8F5', // Cream background
          100: '#f5f2ed',
          200: '#E8E3DB', // Stone
          300: '#d9d2c7',
          400: '#c4b9aa',
          500: '#a89987',
          600: '#8a7868',
          700: '#6e6154',
          800: '#5c5147',
          900: '#2A2823', // Charcoal
        },
        // Semantic Colors
        primary: '#5C6B4F',
        secondary: '#C97A63',
        background: '#FAF8F5',
        foreground: '#2A2823',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        serif: ['var(--font-crimson-pro)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      fontSize: {
        '8xl': '6rem',
        '9xl': '8rem',
        '10xl': '10rem',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(42, 40, 35, 0.08)',
        'card-hover': '0 8px 24px rgba(42, 40, 35, 0.12)',
        'luxury': '0 20px 60px rgba(42, 40, 35, 0.15)',
        'luxury-hover': '0 30px 80px rgba(42, 40, 35, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'slide-in-left': 'slideInLeft 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.8s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-30px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(30px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
