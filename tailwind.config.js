export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { primary: '#6C63FF', dark: '#1A1A2E', accent: '#FF6584', light: '#F8F7FF', muted: '#6B7280' }
      },
      fontFamily: { sans: ['Inter', 'sans-serif'] }
    }
  },
  plugins: []
}
