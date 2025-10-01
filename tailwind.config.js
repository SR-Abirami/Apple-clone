// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        appleGray: "#f5f5f7",
        appleDark: "#1d1d1f",
        appleWhite: "#ffffff",
        // add more if needed
      },
      fontFamily: {
        apple: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "sans-serif"],
      }
    },
  },
  plugins: [],
}

