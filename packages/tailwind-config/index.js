const { fontFamily } = require("tailwindcss/defaultTheme");

const colors = require("./colors");
const fontSize = require("./fontSize");

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            fontSize,
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                tertiary: {
                    DEFAULT: "hsl(var(--tertiary))",
                    foreground: "hsl(var(--tertiary-foreground))",
                },
                quaternary: {
                    DEFAULT: "hsl(var(--quaternary))",
                    foreground: "hsl(var(--quaternary-foreground))",
                },
                "primary-text": {
                    DEFAULT: "hsl(var(--primary-text))",
                    foreground: "hsl(var(--primary-text-foreground))",
                },
                "secondary-text": {
                    DEFAULT: "hsl(var(--secondary-text))",
                    foreground: "hsl(var(--secondary-text-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                ...colors,
            },
            borderRadius: {
                lg: `var(--radius)`,
                md: `calc(var(--radius) - 2px)`,
                sm: "calc(var(--radius) - 4px)",
            },
            fontFamily: {
                sans: ["var(--font-inter)", ...fontFamily.sans],
                serif: ["var(--font-source-serif)", ...fontFamily.serif],
            },
            keyframes: {
                "accordion-down": {
                    from: { height: 0 },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: 0 },
                },
                "scroll-up": {
                    "0%": { transform: "translateY(0%)", opacity: "1" },
                    "25%": { transform: "translateY(-100%)", opacity: "0" },
                    "50%": { transform: "translateY(100%)", opacity: "0" },
                    "100%": { transform: "translateY(0%)", opacity: "1" },
                },
                "slide-left": {
                    "0%": {
                        transform: "translateX(100vw)",
                    },
                    "100%": {
                        transform: "translateX(-100vw)",
                    },
                },
                underline: {
                    "0%": { width: "0%", left: "0" },
                    "100%": { width: "100%", left: "0" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
                "scroll-up": "scroll-up 0.001s ease-in-out",
                "slide-left": "slide-left 60s linear forwards infinite",
                underline: "underline 0.3s ease-out forwards",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};
