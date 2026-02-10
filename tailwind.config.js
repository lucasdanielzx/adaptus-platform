/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // Habilita o dark mode manual (adicionando a classe 'dark' no html)
  darkMode: 'class', 
  theme: {
    extend: {
      // Estende a fonte sans padrão para usar Poppins
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      // Suas cores personalizadas
      colors: {
        primary: '#3B82F6', 
        'primary-dark': '#2563EB',
        'dark-bg': '#0f172a', 
        'dark-card': '#1e293b',
      }
    },
  },
  plugins: [],
}