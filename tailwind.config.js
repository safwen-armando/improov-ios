/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      scale: {
        '10': '0.1',
        '15': '0.15',
        '20': '0.2',
        '25': '0.25',
        '30': '0.3',
        '35': '0.35',
        '40': '0.4',
        '45': '0.45',
        '60': '0.6',
        '65': '0.65'
      },
      colors: {
        'background': '#f4f4f4',
        'primary': {
          200: '#C2E969',
          300: '#8AC53E',
          500: '#6A994E',
          800: '#386641'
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
  plugins: [
    require('@tailwindcss/forms')
  ]
};
