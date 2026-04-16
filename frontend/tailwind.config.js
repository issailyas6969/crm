/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          'crm-gray': '#F9FAFB',
          'crm-border': '#E5E7EB',
        }
      },
    },
    plugins: [],
  }