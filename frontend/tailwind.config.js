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
        brand: {
          primary: 'var(--brand-primary, #3B82F6)',
          secondary: 'var(--brand-secondary, #6366F1)',
          bg: 'var(--bg-primary, #0F172A)',
          card: 'var(--bg-card, #1E293B)',
          border: 'var(--border-color, #334155)',
          text: 'var(--text-primary, #F8FAFC)',
          muted: 'var(--text-muted, #94A3B8)',
          success: '#22C55E',
          warning: '#F59E0B',
          error: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glow': '0 0 20px rgba(59, 130, 246, 0.35)',
      },
    },
  },
  plugins: [],
}
