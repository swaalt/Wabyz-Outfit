/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'wabyz-primary': '#7A6BAD',
        'ios-bg': '#f2f2f7',
        'ios-card': '#ffffff',
        'ios-label': '#3c3c43',
        'ios-secondary': '#8e8e93',
        'ios-separator': '#c6c6c8',
        'ios-red': '#ff3b30',
        'ios-blue': '#007aff',
        'ios-green': '#34c759',
      },
      borderRadius: {
        ios: '12px',
      },
    },
  },
  plugins: [],
};
