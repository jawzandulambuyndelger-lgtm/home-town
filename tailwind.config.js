/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F7F4',
        alabaster: '#F1EFEA',
        charcoal: '#242424',
        slate: '#5A5A58',
        gold: '#C5A46D',
        'gold-dark': '#A68750',
        navy: '#101B2B',
        'navy-light': '#18263C',
        hairline: '#E3DFD7',
      },
      fontFamily: {
        heading: ['"Montserrat"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        architectural: '0.12em',
      },
    },
  },
  plugins: [],
};
