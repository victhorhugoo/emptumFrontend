/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // inclui todos os arquivos do app
  ],
  theme: {
    extend: {
      screens: {
        'xs': '431px',
        // 'sm' continua sendo 640px e acima
        // 'md' continua sendo 768px e acima
        // ... outros breakpoints
      },
  },
  plugins: [
    require("tailwindcss-animate"), // adiciona suporte a animações
  ],
  },
};
