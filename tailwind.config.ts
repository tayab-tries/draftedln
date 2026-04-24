import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        electric: "#2563eb",
      },
      boxShadow: {
        glow: "0 0 70px rgba(37, 99, 235, 0.28)",
      },
    },
  },
  plugins: [],
};
export default config;
