/** @type {import('tailwindcss').Config} */

module.exports = {
    presets: [require("@repo/tailwind-config")],
    content: ["./src/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}"],
};
