import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brass: {
          bright: '#c9a84c',
          mid: '#a07830',
          dark: '#6b4f1a',
        },
        copper: '#b87333',
        ink: {
          void: '#0a0a0f',
          deep: '#0f0e1a',
          surface: '#1a1828',
          elevated: '#221f35',
          mid: '#2d2b4e',
        },
        vermillion: '#c0392b',
        cinnabar: '#e74c3c',
        parchment: '#e8e0d0',
        muted: '#a09880',
      },
      fontFamily: {
        chinese: ['Noto Serif SC', 'serif'],
        gothic: ['IM Fell English', 'serif'],
        display: ['Cinzel Decorative', 'cursive'],
      },
      animation: {
        'gear-slow': 'spin 20s linear infinite',
        'gear-medium': 'spin 12s linear infinite',
        'gear-reverse': 'spin 15s linear infinite reverse',
        'ink-drift': 'inkDrift 8s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        inkDrift: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.6' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)', opacity: '1' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(201, 168, 76, 0.3)' },
          '50%': { boxShadow: '0 0 25px rgba(201, 168, 76, 0.7), 0 0 50px rgba(201, 168, 76, 0.3)' },
        },
      },
      backgroundImage: {
        'ink-gradient': 'radial-gradient(ellipse at top, #1a1828 0%, #0a0a0f 70%)',
        'brass-gradient': 'linear-gradient(135deg, #c9a84c, #a07830)',
        'vermillion-gradient': 'linear-gradient(135deg, #c0392b, #6b1a1a)',
      },
    },
  },
  plugins: [],
}

export default config
