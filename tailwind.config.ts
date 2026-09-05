import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FBFAF7",
        ink: {
          DEFAULT: "#10192B",
          soft: "#1B2740",
        },
        amber: {
          DEFAULT: "#D99A3D",
          soft: "#F3E1C3",
        },
        slate: "#5B6472",
        mist: "#E7E4DC",
      },
      fontFamily: {
        display: ["var(--font-archivo)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
      borderRadius: {
        sm: "4px",
        md: "6px",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.16, 0.8, 0.24, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
