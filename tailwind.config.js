/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#040407',
          900: '#090910',
          850: '#0D0E17',
          800: '#131422',
          700: '#1E2036',
          600: '#2A2C4A',
        },
        accent: {
          light: '#C4B5FD', // lavender
          primary: '#A78BFA', // light purple
          violet: '#7C3AED', // deep violet
          indigo: '#6366F1', // refined indigo
          cyan: '#22D3EE', // crisp cyan highlight
          deep: '#6D28D9',
        },
        text: {
          heading: '#F8FAFC',
          body: '#CBD5E1',
          muted: '#94A3B8',
        }
      },
      fontFamily: {
        heading: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-sm': '0 0 18px rgba(167, 139, 250, 0.25)',
        'glow-md': '0 0 34px rgba(99, 102, 241, 0.35)',
        'glow-lg': '0 0 55px rgba(124, 58, 237, 0.45)',
        'glow-cyan': '0 0 28px rgba(34, 211, 238, 0.25)',
        'glow-inner': 'inset 0 0 24px rgba(167, 139, 250, 0.16)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatRev 7s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        floatRev: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(15px)' },
        }
      }
    },
  },
  plugins: [],
}
