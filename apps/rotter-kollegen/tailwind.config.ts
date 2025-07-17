/** @type {import('tailwindcss').Config} */

module.exports = {
  presets: [require("@repo/tailwind-config")],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/adinkra-ui/**/*.{js,ts,jsx,tsx,mdx}",
  ],
};
