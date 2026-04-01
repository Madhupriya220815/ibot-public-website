/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    screens: {
      sm: '480px',   // override default 640px
      md: '768px',   // override or keep same
      lg: '1024px',
      xl: '1380px',
      '2xl': '1536px',
    },
    extend: {},
  },
  plugins: [],
}

