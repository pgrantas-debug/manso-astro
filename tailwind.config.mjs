/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1E1810',
        cream: '#F4EDE1',
        cream2: '#EAE0CC',
        rust: '#B54B2A',
        'rust-dark': '#8E3A20',
        wood: '#7C5A3A',
        stone: '#8A7F6C',
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mark: ['"Permanent Marker"', 'cursive'],
      },
    },
  },
  plugins: [],
};
