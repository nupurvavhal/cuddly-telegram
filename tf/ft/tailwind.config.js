/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#020617', // slate-950
        },
        surface: {
          DEFAULT: 'rgba(30, 41, 59, 0.5)', // slate-800 with transparency for glassmorphism
          light: 'rgba(51, 65, 85, 0.3)', // slate-700 with transparency
        },
        primary: {
          DEFAULT: '#3b82f6', // blue-500 for primary actions
          light: '#60a5fa', // blue-400
          dark: '#2563eb', // blue-600
          glow: '#60a5fa', // for glowing effects
        },
        danger: {
          DEFAULT: '#ef4444', // red-500 for threats
          light: '#f87171', // red-400
          dark: '#dc2626', // red-600
        },
        success: {
          DEFAULT: '#22c55e', // green-500 for safe status
          light: '#4ade80', // green-400
          dark: '#16a34a', // green-600
        },
        aura: {
          DEFAULT: 'rgba(96, 165, 250, 0.3)', // blue-400 with transparency for aura effects
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'Monaco', 'monospace'], // monospaced for data
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(96, 165, 250, 0.3)',
        'glow-danger': '0 0 20px rgba(239, 68, 68, 0.3)',
        'glow-success': '0 0 20px rgba(34, 197, 94, 0.3)',
      },
    },
  },
  plugins: [],
}

