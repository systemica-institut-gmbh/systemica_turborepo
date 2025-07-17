/** @type {import('tailwindcss').Config} */

module.exports = {
  presets: [require("@repo/tailwind-config")],
  content: [
    "./src/**/*.html",
    "./src/**/*.js",
    "./src/**/*.jsx",
    "./src/**/*.ts",
    "./src/**/*.tsx",
  ],
};
