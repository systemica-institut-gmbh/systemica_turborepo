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
                sans: ["var(--font-poppins)", "sans-serif"],
                playfair: ["var(--font-playfair)"],
                poppins: ["var(--font-poppins)"],
            },
            colors: {
                'sage-green': 'hsl(var(--sage-green))',
                'light-teal': 'hsl(var(--light-teal))',
                'footer-background': 'hsl(var(--footer-background))',
                'dark-teal': 'hsl(var(--dark-teal))',
                'coral': 'hsl(var(--coral))',
                'coral-dark': 'hsl(var(--coral-dark))',
                'orange-accent': 'hsl(var(--orange-accent))',
                'text-body': 'hsl(var(--text-body))',
                'primary-text': 'hsl(var(--primary-text))',
                'secondary-text': 'hsl(var(--secondary-text))',
            },
            keyframes: {
                'slide-in': {
                    '0%': { opacity: '0', transform: 'translateX(100%)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
            },
            animation: {
                'slide-in': 'slide-in 0.5s ease-out',
            },
        },
    },
};
