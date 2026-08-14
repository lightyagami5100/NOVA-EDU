/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // CYGNUS Deep Space Palette
        // Corporate Punk / FUI Palette
        void: '#030305',
        panel: '#0a0a0c',
        acid: {
          DEFAULT: '#d000ff', // Neon Purple
          500: '#d000ff',
          hover: '#e056fd',
        },
        tech: {
          DEFAULT: '#00ff9d',
          alert: '#ff003c',
        },
        primary: {
          DEFAULT: '#d000ff',
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
          950: '#4a044e',
        },
        gray: {
          50: '#e5e7eb',
          100: '#d1d5db',
          200: '#9ca3af',
          300: '#6b7280',
          400: '#4b5563',
          500: '#374151', // Tech Gray
          600: '#1f2937',
          700: '#111827',
          800: '#0a0a0c', // Soft Panel
          900: '#030305', // Void
          950: '#000000',
        },
      },
      fontFamily: {
        // CYGNUS Typography
        sans: ['Rajdhani', 'sans-serif'],
        header: ['Orbitron', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        // Modern Typography Scale
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.16' }],
      },
      spacing: {
        // Modern Spacing Scale
        18: '4.5rem',
        88: '22rem',
        128: '32rem',
      },
      boxShadow: {
        // Modern Shadow System
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'DEFAULT': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
        'none': 'none',
        // Custom Shadows for Modern Look
        'message': '0 2px 8px -1px rgb(0 0 0 / 0.08), 0 1px 4px -2px rgb(0 0 0 / 0.04)',
        'card': '0 4px 12px -2px rgb(0 0 0 / 0.08), 0 2px 8px -4px rgb(0 0 0 / 0.04)',
        'hover': '0 8px 24px -4px rgb(0 0 0 / 0.12), 0 4px 12px -6px rgb(0 0 0 / 0.08)',
        'glass': '0 8px 32px -8px rgb(0 0 0 / 0.2), 0 4px 16px -4px rgb(0 0 0 / 0.12)',
      },
      borderRadius: {
        'none': '0',
        'sm': '1px',
        DEFAULT: '2px',
        'md': '4px',
        'lg': '0px', // OVERRIDE ROUNDED LOOK
        'xl': '0px', // OVERRIDE ROUNDED LOOK
        '2xl': '0px', // OVERRIDE ROUNDED LOOK
        '3xl': '0px', // OVERRIDE ROUNDED LOOK
        'full': '9999px',
      },
      animation: {
        // Modern Animations
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 1.5s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backdropBlur: {
        // Modern Backdrop Blur
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
      },
      transitionDuration: {
        // Modern Transitions
        '2000': '2000ms',
        '3000': '3000ms',
      },
      transitionTimingFunction: {
        // Modern Easing
        'in-out-quad': 'cubic-bezier(0.45, 0, 0.55, 1)',
        'in-out-cubic': 'cubic-bezier(0.65, 0, 0.35, 1)',
        'out-quad': 'cubic-bezier(0, 0, 0.58, 1)',
        'out-cubic': 'cubic-bezier(0.33, 1, 0.68, 1)',
      },
    },
  },
  variants: {
    extend: {
      visibility: ['group-hover'],
      scale: ['group-hover'],
      rotate: ['group-hover'],
      translate: ['group-hover'],
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
