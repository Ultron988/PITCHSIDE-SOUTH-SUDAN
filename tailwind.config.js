export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        club: {
          primary: '#38BDF8',
          primaryDark: '#0284C7',
          dark: '#0F172A',
          white: '#FFFFFF',
          light: '#E0F2FE',
          gray: '#64748B',
          background: '#020617',
          accent: '#22D3EE'
        }
      },
      boxShadow: {
        glow: '0 24px 80px rgba(56,189,248,0.16)'
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
