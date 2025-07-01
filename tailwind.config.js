/** @type {import('tailwindcss').Config} */
import forms from '@tailwindcss/forms';

export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      scale: {
        10: '0.1',
        15: '0.15',
        20: '0.2',
        25: '0.25',
        30: '0.3',
        35: '0.35',
        40: '0.4',
        45: '0.45',
        60: '0.6',
        65: '0.65'
      },
      colors: {
        'background': '#f4f4f4',
        'primary': {
          50: '#F0F3FF',
          100: '#E1E7FF',
          200: '#C7D2FE',
          300: '#93A3FE',
          400: '#4F6BFF',
          500: '#1A2FC2',
          600: '#1527B0',
          700: '#12209B',
          800: '#1423A1',
          900: '#0F1A85'
        },
        'secondary': {
          50: '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#7C3AED',
          600: '#6D28D9',
          700: '#5B21B6',
          800: '#4C1D95',
          900: '#3C1A78'
        },
        'red': {
          650: '#C33647'
        },
        'base': {
          default: '#4C4C4C',
          50: '#E0E0E0',
          300: '#757575',
          700: '#333333'
        },

        'white-smoke': '#F5F5F5',
        'orange-250': '#F4B14C',
        'gray-20': '#333333',
        'gray-85': '#D9D9D9',
        'gray-88': '#E0E0E0',
        'tundora': '#4C4C4C',
        'red-350': '#EB5757',
        'red-75': '#FBE2DE33'
      }
    }
  },
  darkMode: 'class',
  plugins: [forms]
};
