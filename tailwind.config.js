/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#11100F',
        coal: '#171512',
        sand: '#F5F1E6',
        muted: '#B7AEA1',
        card: '#201D19',
        line: 'rgba(245, 241, 230, 0.12)',
        brand: '#D6A25E',
        accent: '#A36A58'
      },
      boxShadow: {
        soft: '0 24px 80px rgba(0, 0, 0, 0.32)'
      }
    }
  },
  plugins: []
};
