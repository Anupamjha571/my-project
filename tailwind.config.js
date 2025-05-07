/* eslint-disable */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    fontSize: {
      xxs: '10px',
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '4rem',
    },
    minWidth: {
      90: '90px',
      full: '100%',
      half: '50%',
    },
    extend: {
      keyframes: {
        popBounce: {
          '0%': { transform: 'scale(0)' },
          '30%': { transform: 'scale(1.5)' },
          '50%': { transform: 'scale(0.95)' },
          '70%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        popBounce: 'popBounce 0.8s ease-out',
      },
      colors: {
        custom: {
          g1: '#F7F7F7',
          g2: '#F0F0F0',
          g3: '#686868',
          g4: '#EAEAEA',
          b1: '#477DFF',
          b2: '#3B3E43',
          blue1: '#3C5CA1',
          blue2: '#E2EAFF',
          blue3: '#F0F4FF',
        },
        gray: {
          0: '#70747B',
          10: '#DBDBDB',
          100: '#DADCDD',
          1000: '#636566',
          c1: '#CBCBCB',
          c2: '#F7F7F7',
          c3: '#D1D1D1',
          c4: '#F2F2F2',
          c5: '#585858',
          c6: '#616161',
          c7: '#868686',
          c8: '#EAEAEA',
          c9: '#7B7B7B',
          c10: '#E6E6E6',
          c11: '#676767',
          c12: '#9E9E9E',
        },
        blue: {
          100: '#244CA1',
          c1: '#EDF7FF',
          c2: '#F5FAFF',
          c3: '#F0F7FF',
        },
        white: {
          0: '#FFFFFF',
          100: '#F8F8F8',
          200: '#EEEEEE',
          300: '#FAFAFA',
          400: '#F0F8FF',
        },
        red: {
          100: '#E21616',
        },
        green: {
          0: '#58BF68',
          100: '#86CE9D',
          1000: '#7FFFD4',
        },
        yellow: {
          0: '#FF9933',
          10: '#FFF8DE',
          100: 'rgba(255, 153, 51, 0.1)',
          1000: 'rgba(226, 22, 22, 0.1)',
          c1: '#91740C',
        },
        black: {
          10: '#202224',
          100: '#131212',
          1000: '#3B3E43',
          c1: '#686868',
          c2: '#E8EFFF',
          c3: '#202020',
          c4: '#000',
        },
        shadow: {
          0: '0px 0px 14px rgba(0, 0, 0, 0.25)',
          10: '0px 0px 12px rgba(0, 0, 0, 0.09)',
          100: '0px 1px 20px rgba(0, 0, 0, 0.15)',
        },
        green: {
          0: '#E2FFDE',
          10: '#1D910C',
          100: '#E7FBE7',
          c1: '#238C41',
        },
      },
      height: {
        h1: '52px',
        100: '38vh',
      },
    },
    screens: {
      sm: '768px', // Small screens and up
      md: '960px',
      xl: '1280px',
      lg: '1024px',
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: ['light'],
  },
};
