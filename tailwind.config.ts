import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-hk-grotesk)"],
        serif: ["var(--font-orange)"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        "b-back": {
          DEFAULT: "#FDF6EE",
        },
        "b-pink": {
          DEFAULT: "#E35CA9",
          light: "#E991C3",
        },
        "b-teal": {
          DEFAULT: "#31C5BA",
          light: "#B4E7E3",
        },
        "b-green": {
          DEFAULT: "#01A17A",
          light: "#6CF4DC",
        },
        "b-yellow": {
          DEFAULT: "#F0B485",
          light: "#F8E99E",
        },
        "b-orange": {
          DEFAULT: "#FFDDC6",
        },
        "b-red": {
          DEFAULT: "#E35C5C",
          dark: "#470C16",
        },
        "b-purple": {
          DEFAULT: "#9376BB",
          light: "#DEC6FF",
        },
        "b-blue": {
          DEFAULT: "#62C2D7",
          light: "#B8DFF0",
        },
      },
      keyframes: {
        overlayShow: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        contentShow: {
          from: {
            opacity: "0",
            transform: "translate(-50%, -48%) scale(0.96)",
          },
          to: { opacity: "1", transform: "translate(-50%, -50%) scale(1)" },
        },
        slideDownAndFade: {
          from: { opacity: "0", transform: "translateY(-2px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideLeftAndFade: {
          from: { opacity: "0", transform: "translateX(2px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        slideUpAndFade: {
          from: { opacity: "0", transform: "translateY(2px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideRightAndFade: {
          from: { opacity: "0", transform: "translateX(-2px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        slideDown: {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        slideUp: {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        overlayShow: "overlayShow 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        contentShow: "contentShow 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        slideDownAndFade:
          "slideDownAndFade 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        slideLeftAndFade:
          "slideLeftAndFade 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        slideUpAndFade: "slideUpAndFade 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        slideRightAndFade:
          "slideRightAndFade 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        slideDown: "slideDown 300ms cubic-bezier(0.87, 0, 0.13, 1)",
        slideUp: "slideUp 300ms cubic-bezier(0.87, 0, 0.13, 1)",
      },
    },
  },
  safelist: [
    // Dynamic gradient classes used in product pages
    // /30 opacity variants for ingredient strip gradients
    "from-b-yellow/30", "from-b-teal-light/30", "from-b-teal/30", "from-b-pink/30",
    "from-b-green/30", "from-b-purple/30", "from-b-blue/30",
    "from-b-yellow-light/30", "from-b-green-light/30", "from-b-purple-light/30", "from-b-blue-light/30", "from-b-pink-light/30",
    "via-b-yellow/30", "via-b-teal-light/30", "via-b-teal/30", "via-b-pink/30",
    "via-b-green/30", "via-b-purple/30", "via-b-blue/30",
    "via-b-yellow-light/30", "via-b-green-light/30", "via-b-purple-light/30", "via-b-blue-light/30", "via-b-pink-light/30",
    "to-b-yellow/30", "to-b-teal-light/30", "to-b-teal/30", "to-b-pink/30",
    "to-b-green/30", "to-b-purple/30", "to-b-blue/30",
    "to-b-yellow-light/30", "to-b-green-light/30", "to-b-purple-light/30", "to-b-blue-light/30", "to-b-pink-light/30",
    // Solid gradient stops
    "from-b-yellow", "from-b-teal-light", "from-b-teal", "from-b-pink", "from-b-green",
    "from-b-purple", "from-b-blue", "from-b-yellow-light", "from-b-green-light", "from-b-purple-light", "from-b-blue-light", "from-b-pink-light",
    "via-b-yellow", "via-b-teal-light", "via-b-teal", "via-b-pink", "via-b-green",
    "via-b-purple", "via-b-blue", "via-b-yellow-light", "via-b-green-light", "via-b-purple-light", "via-b-blue-light", "via-b-pink-light",
    "to-b-yellow", "to-b-teal-light", "to-b-teal", "to-b-pink", "to-b-green",
    "to-b-purple", "to-b-blue", "to-b-yellow-light", "to-b-green-light", "to-b-purple-light", "to-b-blue-light", "to-b-pink-light",
  ],
  plugins: [],
};
export default config;
