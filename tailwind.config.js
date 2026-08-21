/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep rose/pink — the main accent family
        rose: {
          50: '#fce4ec',
          100: '#f8c4d4',
          200: '#f0a0b8',
          300: '#e8809c',
          400: '#d46080',
          500: '#b84060',
          600: '#942d4a',
        },
        // Maroon/burgundy — primary backgrounds
        maroon: {
          50: '#5a1a2e',
          100: '#4a1528',
          200: '#3d0c1c',
          300: '#2d0a1a',
          400: '#1f0712',
          500: '#14040b',
        },
        // Wine — deeper accent for cards/surfaces
        wine: {
          50: '#6b1d35',
          100: '#5a1830',
          200: '#4a1228',
          300: '#3a0e20',
        },
        // Petal — soft light pink for highlights/text on dark
        petal: {
          50: '#fdf0f4',
          100: '#f5d5e0',
          200: '#eeb8ca',
          300: '#e09ab4',
        },
        // Gold — warm accent
        gold: {
          200: '#e8c878',
          300: '#d4a84b',
          400: '#c9913c',
          500: '#b07a2e',
        },
        // Ink — text on dark backgrounds (inverted: light = primary text)
        ink: {
          100: '#f5e6e0',
          200: '#e8d0c8',
          300: '#c8a898',
          400: '#a87088',
          500: '#8a5870',
          600: '#6b3d55',
          700: '#4e2840',
          800: '#331828',
          900: '#1f0e18',
        },
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        polaroid: '0 10px 30px -8px rgba(20, 4, 11, 0.55)',
        glow: '0 0 40px -5px rgba(212, 168, 75, 0.45)',
        'glow-lg': '0 0 90px -10px rgba(212, 168, 75, 0.35)',
        'glow-rose': '0 0 40px -5px rgba(184, 64, 96, 0.4)',
        letter: '0 24px 60px -18px rgba(20, 4, 11, 0.6)',
        vinyl: '0 8px 40px -8px rgba(0,0,0,0.6), 0 0 80px -20px rgba(184, 64, 96, 0.3)',
      },
      backgroundImage: {
        'paper-grain':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        flicker: {
          '0%, 100%': { transform: 'scale(1) rotate(-1deg)', opacity: '1' },
          '25%': { transform: 'scale(1.06) rotate(2deg)', opacity: '0.92' },
          '50%': { transform: 'scale(0.95) rotate(-2deg)', opacity: '0.97' },
          '75%': { transform: 'scale(1.03) rotate(1deg)', opacity: '0.9' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.25', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(3deg)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(9px)' },
        },
        breathe: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.9' },
        },
        'spin-vinyl': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'tonearm-on': {
          '0%': { transform: 'rotate(-30deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        'tonearm-off': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-30deg)' },
        },
        'vinyl-drop': {
          '0%': { transform: 'translateY(-40px) scale(0.85)', opacity: '0' },
          '60%': { transform: 'translateY(6px) scale(1.02)', opacity: '1' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
      },
      animation: {
        flicker: 'flicker 1.1s ease-in-out infinite',
        twinkle: 'twinkle 3.4s ease-in-out infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'bounce-soft': 'bounce-soft 1.9s ease-in-out infinite',
        breathe: 'breathe 4.5s ease-in-out infinite',
        'spin-vinyl': 'spin-vinyl 2.8s linear infinite',
        'tonearm-on': 'tonearm-on 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'tonearm-off': 'tonearm-off 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'vinyl-drop': 'vinyl-drop 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
}
