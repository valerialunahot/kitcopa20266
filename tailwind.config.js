/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        verde:    '#009B3A',
        verdeEsc: '#052E1A',
        amarelo:  '#FEDF00',
        amareloD: '#E8B800',
        azul:     '#1B249B',
        azulEsc:  '#002776',
        creme:    '#FFFDF5',
      },
      fontFamily: {
        display: ['Anton', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
