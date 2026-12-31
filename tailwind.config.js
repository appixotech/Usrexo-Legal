/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#102A43',
          deep: '#0B2138',
          mid: '#1C3F60',
          light: '#2A557E',
          soft: '#EBF1F7',
        },
        amberbrand: {
          DEFAULT: '#F28C28',
          deep: '#D97210',
          soft: '#FFF3E6',
          muted: '#FBE0C3',
        },
        ivory: {
          DEFAULT: '#FAF7F2',
          deep: '#F2EDE4',
          border: '#E6DFD3',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px -2px rgba(16, 42, 67, 0.06), 0 1px 3px rgba(16, 42, 67, 0.04)',
        elevated: '0 12px 32px -8px rgba(16, 42, 67, 0.14), 0 2px 8px rgba(16, 42, 67, 0.06)',
        phone: '0 32px 80px -20px rgba(11, 33, 56, 0.35), 0 0 0 1px rgba(16, 42, 67, 0.08)',
      },
    },
  },
  plugins: [],
};
