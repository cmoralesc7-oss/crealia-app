/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primario · Violeta-índigo
        primary: {
          50: '#EEECFD',
          100: '#DDD9FB',
          200: '#BCB4F6',
          300: '#9A8EF1',
          400: '#7969ED',
          500: '#5B4BE8',
          600: '#4736D4',
          700: '#3A2BAD',
          800: '#2D2186',
          900: '#1F1760',
        },
        // Acento · Coral
        accent: {
          tint: '#FFE3DF',
          soft: '#FF9B90',
          DEFAULT: '#FF6B5C',
          base: '#FF6B5C',
          deep: '#F2553F',
        },
        // Neutros claros (fondos, superficies, bordes, texto)
        neutral: {
          bg: '#FAFAFB',
          surface: '#FFFFFF',
          border: '#E2E2EA',
          'border-soft': '#ECECF1',
          'border-softer': '#F1F1F5',
          secondary: '#6B7080',
          muted: '#9A9AA8',
          'text-secondary': '#5C6070',
          text: '#1A1C23',
        },
        // Modo oscuro de la app (slate)
        dark: {
          base: '#0F1117',
          stage: '#0B0D12',
          surface: '#171A22',
          elevated: '#222838',
          border: '#2A3142',
          'border-soft': '#1C1F2A',
          text: '#FFFFFF',
          'text-secondary': '#A8ADBD',
          muted: '#6B6E7E',
          'muted-soft': '#8A8E9E',
        },
        // Semánticos
        success: { DEFAULT: '#16A34A', bg: '#E7F6ED' },
        warning: { DEFAULT: '#F59E0B', bg: '#FEF3E2', text: '#B45309' },
        error: { DEFAULT: '#EF4444', bg: '#FEE2E2' },
        // Chips de redes sociales
        social: {
          instagram: { fg: '#C13584', bg: '#FCEEF6' },
          tiktok: { fg: '#1A1C23', bg: '#EEEEF1' },
          facebook: { fg: '#1877F2', bg: '#EAF2FE' },
          linkedin: { fg: '#0A66C2', bg: '#E8F1FA' },
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        sm: '10px',
        DEFAULT: '11px',
        md: '13px',
        lg: '15px',
        xl: '18px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(20,20,40,.04)',
        'button-primary': '0 2px 8px rgba(255,107,92,.28)',
        'button-primary-hover': '0 6px 16px rgba(255,107,92,.4)',
        'plan-card': '0 8px 28px rgba(91,75,232,.14)',
        'focus-primary': '0 0 0 4px rgba(91,75,232,.15)',
        'focus-error': '0 0 0 4px rgba(239,68,68,.12)',
      },
      keyframes: {
        'crea-spin': {
          to: { transform: 'rotate(360deg)' },
        },
        'crea-pop': {
          '0%': { transform: 'scale(.6)', opacity: '0' },
          '60%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'crea-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'crea-blink': {
          '0%, 100%': { opacity: '.35' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'crea-spin': 'crea-spin .7s linear infinite',
        'crea-pop': 'crea-pop .5s ease-out',
        'crea-float': 'crea-float 4s ease-in-out infinite',
        'crea-blink': 'crea-blink 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
