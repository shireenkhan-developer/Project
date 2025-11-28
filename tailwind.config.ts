import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pink: "#F8D7E3",
        rose: "#B49286",
        lavender: "#E9D8FD",
        peach: "#FFE4D6",
        cream: "#FFF7F2",
        "text-dark": "#3A3A3A",
        "text-gray": "#6B6B6B",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "3xl": "1.875rem",
      },
      boxShadow: {
        soft: "0 2px 15px rgba(180, 146, 134, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;



