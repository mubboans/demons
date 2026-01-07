/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000', // Absolute Obsidian
        surface: '#0D0D0D',  // Deep Charcoal
        primary: '#FF0000', // Crimson High-Intensity
        secondary: '#FFFFFF', // White
        text: '#F5F5F7',
        accent: '#2A2A2A', // Dark accents
        neutral: {
          900: '#171717',
          950: '#0A0A0A',
        }
      },
      borderRadius: {
        '3xl': '32px',
        '4xl': '40px',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
