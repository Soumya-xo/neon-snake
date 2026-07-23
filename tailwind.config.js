/** @type {import('tailwindcss').Config} */
export default {
  // Enable class-based dark mode so we can toggle Dark/Light manually
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core neon palette used throughout the game
        neon: {
          green: '#39ff14',
          greenDark: '#0fbf3f',
          // Deeper, higher-contrast shades used for text/borders in LIGHT mode,
          // where the raw neon colors above are too bright to read against
          // a light background.
          greenText: '#0a8f34',
          pink: '#ff2e88',
          pinkText: '#c81760',
          blue: '#2ee6ff',
          blueText: '#0284c7',
        },
        bgdark: {
          900: '#05070a',
          800: '#0b0f14',
          700: '#121821',
        },
      },
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 5px #39ff14, 0 0 20px #39ff14, 0 0 40px rgba(57,255,20,0.4)',
        neonPink: '0 0 5px #ff2e88, 0 0 20px #ff2e88, 0 0 40px rgba(255,46,136,0.4)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: 1, filter: 'brightness(1)' },
          '50%': { opacity: 0.7, filter: 'brightness(1.4)' },
        },
        floatUp: {
          '0%': { transform: 'translateY(0)', opacity: 1 },
          '100%': { transform: 'translateY(-40px)', opacity: 0 },
        },
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: 0, transform: 'scale(0.9)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-6px)' },
          '75%': { transform: 'translateX(6px)' },
        },
      },
      animation: {
        pulseGlow: 'pulseGlow 1.4s ease-in-out infinite',
        floatUp: 'floatUp 0.8s ease-out forwards',
        fadeIn: 'fadeIn 0.4s ease-out forwards',
        scaleIn: 'scaleIn 0.3s ease-out forwards',
        shake: 'shake 0.4s ease-in-out',
      },
    },
  },
  plugins: [],
}
