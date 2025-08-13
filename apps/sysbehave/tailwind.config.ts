/** @type {import('tailwindcss').Config} */

module.exports = {
    content: [
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "../../packages/ui-shadcn/src/**/*.{js,ts,jsx,tsx,mdx}",
        "../../packages/ui-shadcnblocks/src/components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class", // Enable dark mode with class strategy
    theme: {
        extend: {},
    },
    plugins: [],
};
