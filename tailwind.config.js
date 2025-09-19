/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{css,scss}',
  ],
  theme: {
    extend: {
      borderRadius: {
        10: '10px',
        15: '15px',
      },
      spacing: {
        '30px': '30px',
        '20px': '20px',
        '15px': '15px',
        '10px': '10px',
        '8px': '8px',
      },
      fontSize: {
        20: '20px',
      },
      fontFamily: {
        roboto: ['Roboto'],
      },
      colors: {
        linkBlue: '#3399ff', // Replace with the hex color from the image
        primary: {
          DEFAULT: '#3b9ff3',
          darker: '#1e62dc',
          menu: '#1890ff',
          1: '#091DA9',
          2: '#1E62DC',
          3: '#3B9FF3',
          4: '#44B5F2',
          5: '#5ACFF9',
          6: '#6DDFFD',
          9: '#E5F3FF',
          10: '#EEF2FA',
          11: '#ebf8ff',
        },
        success: {
          DEFAULT: '#18ba92',
        },
        danger: {
          lighter: '#feeaea',
          DEFAULT: '#f42829',
          darker: '#dc2425',
        },
        grey: {
          50: '#f9f9f9',
          100: '#e8e8ea',
          200: '#d2d1d4',
          300: '#bbbabf',
          400: '#a5a3a9',
          DEFAULT: '#8e8c94',
          600: '#77757f',
          700: '#615e69',
          800: '#4a4754',
          900: '#34303e',
          950: '#1d1929',
        },
      },
      letterSpacing: {
        tightest: '-0.5px',
        tighter: '-0.4px',
        tight: '-0.25px',
        normal: '0',
        wide: '0.25px',
        wider: '0.4px',
        widest: '0.5px',
      },
    },
  },
  plugins: [],
};
