/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8b5cf6', // violet-500
          hover: '#7c3aed', // violet-600
        },
        background: '#09090b', // zinc-950
        surface: '#18181b', // zinc-900
        text: '#f4f4f5', // zinc-100
        muted: '#a1a1aa', // zinc-400
      }
    },
  },
  plugins: [],
}
