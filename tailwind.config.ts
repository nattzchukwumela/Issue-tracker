import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}", // App router files
    "./components/**/*.{js,ts,jsx,tsx}", // Shared components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;
