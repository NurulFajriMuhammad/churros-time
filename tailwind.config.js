/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { cokelat: '#1a0f0a', krem: '#fff3e0', kayu: '#c8924f', api: '#ff8a3d', emas: '#ffc15e' },
      fontFamily: { judul: ['Fredoka Variable', 'Fredoka', 'system-ui', 'sans-serif'], isi: ['Jakarta', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
