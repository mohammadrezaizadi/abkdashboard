import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    darkMode: 'class',
    extend: {
      aspectRatio: {
        auto: 'auto',
        square: '1 / 1',
        video: '16 / 9',
        plaque: '16 / 4'
      },
      colors: {
        primary: {
          50: '#aab1f6',
          100: '#929bef',
          200: '#808bef',
          300: '#6c78ea',
          400: '#5f6cea',
          500: '#525FE1',
          600: '#424ec5',
          700: '#333da9',
          800: '#293294',
          900: '#1b2373',
        },

        secondary: {
          50: '#eaa56e',
          100: '#ee9854',
          200: '#ec8a3c',
          300: '#ee7d24',
          400: '#f3730e',
          500: '#F86F03',
          600: '#dc6303',
          700: '#be5502',
          800: '#9d4702',
          900: '#793702',
        },

        gry: {
          50: '#ebebeb',
          100: '#c0c0c0',
          200: '#a1a1a1',
          300: '#767676',
          400: '#5c5c5c',
          500: '#333333',
          600: '#2e2e2e',
          700: '#242424',
          800: '#1c1c1c',
          900: '#151515',

        },
      },
  }
}
}
