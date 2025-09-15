/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(218 28% 12%)',
        'accent': 'hsl(170 60% 45%)',
        'primary': 'hsl(220 80% 50%)',
        'surface': 'hsl(218 28% 16%)',
        'text-primary': 'hsl(210 15% 95%)',
        'text-secondary': 'hsl(210 15% 70%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(218, 28%, 16%, 0.5)',
        'modal': '0 16px 32px hsla(218, 28%, 16%, 0.6)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      }
    },
  },
  plugins: [],
}