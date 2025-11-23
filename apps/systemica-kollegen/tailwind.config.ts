/** @type {import('tailwindcss').Config} */

module.exports = {
    presets: [require("@repo/tailwind-config")],
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./utils/**/*.{js,ts,jsx,tsx,mdx}",
        "../../packages/ui-shadcn/src/**/*.{js,ts,jsx,tsx,mdx}",
        "../../packages/ui-shadcnblocks/src/components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                playfair: ["var(--font-playfair)"],
                poppins: ["var(--font-poppins)"],
            },
        },
    },
};
