import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: { extend: {
    colors: {
      ink: "#101322", violet: "#7567F8", lilac: "#A79BFF",
      paper: "#F7F7FC", mint: "#72D6B1"
    },
    boxShadow: { soft: "0 16px 50px rgba(31, 27, 75, .08)" }
  }},
  plugins: []
};
export default config;
