/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    // Dynamicky generované třídy podle barev
    { pattern: /bg-(amber|emerald|rose|blue|purple|stone|orange|green|yellow|indigo|pink|teal)-(50|100|200|300|400|500|600|700|800|900)/ },
    { pattern: /text-(amber|emerald|rose|blue|purple|stone|orange|green|yellow|indigo|pink|teal)-(50|100|200|300|400|500|600|700|800|900)/ },
    { pattern: /border-(amber|emerald|rose|blue|purple|stone|orange|green|yellow|indigo|pink|teal)-(50|100|200|300|400|500|600|700|800|900)/ },
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
