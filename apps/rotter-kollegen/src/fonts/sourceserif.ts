import localFont from "next/font/local";

// Using the variable font from Fontsource for optimal file size and flexibility
export const sourceSerif = localFont({
    src: "../../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2",
    variable: "--font-source-serif",
    display: "swap",
    weight: "200 900", // Variable font supports weight range
});
